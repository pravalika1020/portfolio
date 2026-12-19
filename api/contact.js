import { metric } from '@vercel/functions';

const DEFAULT_RECIPIENT = 'pravalika8388@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value, maxLen) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function validatePayload(raw) {
  if (!raw || typeof raw !== 'object') {
    return { error: 'Invalid request payload.' };
  }

  if (raw._honey && String(raw._honey).trim()) {
    return { isSpam: true };
  }

  const name = sanitizeSingleLine(raw.name, 120);
  const email = sanitizeSingleLine(raw.email, 200).toLowerCase();
  const subject = sanitizeSingleLine(raw.subject, 200);
  const message = String(raw.message || '').trim().slice(0, 4000);

  if (name.length < 2) return { error: 'Please enter your name.' };
  if (!EMAIL_REGEX.test(email)) return { error: 'Please enter a valid email address.' };
  if (subject.length < 2) return { error: 'Please enter a subject.' };
  if (message.length < 5) return { error: 'Please enter a message (at least 5 characters).' };

  return { data: { name, email, subject, message } };
}

async function sendViaResend({ apiKey, recipient, fromEmail, data }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipient],
      reply_to: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend HTTP ${res.status}: ${errText}`);
  }

  return { ok: true, needsActivation: false, provider: 'resend' };
}

async function sendViaFormSubmit({ recipient, data, origin, referer }) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: origin,
      Referer: referer,
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      _subject: `Portfolio Inquiry: ${data.subject}`,
      _replyto: data.email,
      _template: 'table',
      _captcha: 'false',
      message: data.message,
    }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`FormSubmit returned non-JSON (${res.status})`);
  }

  const json = await res.json();
  const msg = String(json?.message || '');
  const succeeded = json?.success === true || json?.success === 'true';

  if (!succeeded && /activat/i.test(msg)) {
    return {
      ok: true,
      needsActivation: true,
      provider: 'formsubmit',
      message:
        'A one-time FormSubmit activation link was sent to pravalika8388@gmail.com. Click "Activate Form" in your inbox to deliver this and future messages.',
    };
  }

  if (!res.ok || !succeeded) {
    throw new Error(msg || `FormSubmit error (${res.status})`);
  }

  return { ok: true, needsActivation: false, provider: 'formsubmit' };
}

/**
 * Vercel Node.js Serverless Function for portfolio contact form submissions.
 */
export async function POST(request) {
  const startedAt = performance.now();
  let provider = 'none';
  let outcome = 'error';

  try {
    let body;
    try {
      body = await request.json();
    } catch {
      outcome = 'invalid_json';
      return Response.json({ ok: false, error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const validation = validatePayload(body);
    if (validation.isSpam) {
      outcome = 'spam_ignored';
      return Response.json({ ok: true, message: 'Message received.' }, { status: 200 });
    }
    if (validation.error) {
      outcome = 'validation_error';
      return Response.json({ ok: false, error: validation.error }, { status: 400 });
    }

    const recipient = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;
    const resendKey = process.env.RESEND_API_KEY;

    let result;
    if (resendKey) {
      provider = 'resend';
      result = await sendViaResend({
        apiKey: resendKey,
        recipient,
        fromEmail: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        data: validation.data,
      });
    } else {
      provider = 'formsubmit';
      const origin =
        request.headers.get('origin') || 'https://portfolio-rho-seven-zd5kugubf4.vercel.app';
      const referer = request.headers.get('referer') || `${origin}/`;
      result = await sendViaFormSubmit({
        recipient,
        data: validation.data,
        origin,
        referer,
      });
    }

    outcome = result.needsActivation ? 'activation_pending' : 'success';

    return Response.json(
      {
        ok: true,
        provider: result.provider,
        needsActivation: result.needsActivation,
        message:
          result.message ||
          `Your message has been sent to ${recipient}. Thank you for reaching out!`,
      },
      { status: result.needsActivation ? 202 : 200 }
    );
  } catch (err) {
    console.error('[api/contact] Delivery failed:', err);
    return Response.json(
      {
        ok: false,
        fallbackToClient: provider === 'formsubmit',
        error: 'Server relay unavailable right now.',
      },
      { status: 502 }
    );
  } finally {
    metric('contact.submissions', 1, { outcome, provider });
    metric('contact.duration_ms', Math.round(performance.now() - startedAt), { provider });
  }
}
