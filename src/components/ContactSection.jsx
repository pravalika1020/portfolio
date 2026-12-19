import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Send,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { contactInfo } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const isFormConnected = Boolean(contactInfo.formEndpoint && contactInfo.formEndpoint.trim());

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  function buildMailtoHref() {
    const subject = encodeURIComponent(
      formState.subject.trim() || 'Opportunity Inquiry — Boda Pravalika'
    );
    const bodyLines = [
      formState.name.trim() ? `From: ${formState.name.trim()}` : '',
      formState.email.trim() ? `Reply-To: ${formState.email.trim()}` : '',
      '',
      formState.message.trim(),
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    return `mailto:${contactInfo.email.value}?subject=${subject}&body=${body}`;
  }

  async function submitDirectFallback() {
    const endpoint = contactInfo.fallbackFormEndpoint;
    if (!endpoint) throw new Error('No fallback endpoint configured');

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: formState.name,
        email: formState.email,
        _subject: `Portfolio Inquiry: ${formState.subject}`,
        _replyto: formState.email,
        _template: 'table',
        _captcha: 'false',
        message: formState.message,
      }),
    });

    const data = await res.json().catch(() => ({}));
    const msg = String(data?.message || '');
    const succeeded = data?.success === true || data?.success === 'true';

    if (!succeeded && /activat/i.test(msg)) {
      return {
        needsActivation: true,
        message:
          'A one-time FormSubmit activation link was sent to pravalika8388@gmail.com. Check your inbox and click "Activate Form" once to deliver this and future messages.',
      };
    }
    if (!res.ok || !succeeded) {
      throw new Error(msg || 'Submission failed');
    }
    return {
      needsActivation: false,
      message: `Your message has been sent straight to ${contactInfo.email.value}. Thank you for reaching out!`,
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isFormConnected) {
      setStatus({
        type: 'info',
        text: 'Direct form submission is not connected to a backend endpoint yet. Click "Email Directly" below to send your message via your email client to pravalika8388@gmail.com.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      let result;
      const response = await fetch(contactInfo.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (response.ok && data?.ok) {
          result = data;
        } else if (data?.fallbackToClient) {
          result = await submitDirectFallback();
        } else {
          throw new Error(data?.error || 'Submission failed');
        }
      } else if (response.status === 404 || response.status === 405) {
        result = await submitDirectFallback();
      } else {
        throw new Error('Unexpected server response');
      }

      setStatus({
        type: result.needsActivation ? 'info' : 'success',
        text:
          result.message ||
          `Your message has been sent straight to ${contactInfo.email.value}. Thank you for reaching out!`,
      });

      if (!result.needsActivation) {
        setFormState({ name: '', email: '', subject: '', message: '', _honey: '' });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err?.message && !/fetch|unexpected/i.test(err.message)
            ? err.message
            : `Unable to send right now. Please click "Email Directly" to email ${contactInfo.email.value}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-transparent py-20 transition-colors duration-300 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid-midnight pointer-events-none absolute inset-0 opacity-40 dark:opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-electric-500/5 blur-[130px] dark:bg-electric-600/15"
      />

      <div className="section-container relative">
        <SectionHeading
          icon={Mail}
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Open to entry-level web developer roles, internships, and collaborative software opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="glass-panel mt-12 overflow-hidden"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="min-w-0 border-b border-slate-200 bg-gradient-to-br from-navy-900 via-navy-800 to-electric-600 p-6 text-white sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r dark:border-white/10 dark:from-midnight-900 dark:via-midnight-800 dark:to-electric-600/15">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">Contact Details</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/90 dark:text-slate-300">
                Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <dl className="mt-7 space-y-4 text-sm">
                {/* Email */}
                <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/30">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-blue-200">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                          Email
                        </dt>
                        <dd className="mt-0.5 truncate">
                          <a
                            href={`mailto:${contactInfo.email.value}`}
                            className="font-semibold text-white hover:text-blue-200"
                          >
                            {contactInfo.email.value}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={contactInfo.linkedin.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/35 hover:bg-white/15"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-blue-200">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                        LinkedIn
                      </dt>
                      <dd className="mt-0.5 truncate font-semibold text-white">
                        {contactInfo.linkedin.label}
                      </dd>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-200" />
                </a>

                {/* GitHub */}
                <a
                  href={contactInfo.github.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/35 hover:bg-white/15"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-blue-200">
                      <Github className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                        GitHub
                      </dt>
                      <dd className="mt-0.5 truncate font-semibold text-white">
                        {contactInfo.github.label}
                      </dd>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-200" />
                </a>

                {/* Phone */}
                <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/30">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-blue-200">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      {contactInfo.phone.value ? (
                        <a
                          href={`tel:${contactInfo.phone.value}`}
                          className="font-semibold text-white hover:text-blue-200"
                        >
                          {contactInfo.phone.value}
                        </a>
                      ) : (
                        <span className="text-blue-100/80">{contactInfo.phone.placeholder}</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right Contact Form */}
            <div className="min-w-0 p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Send a Message</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Messages are sent directly to{' '}
                <span className="font-semibold text-navy-800 dark:text-electric-400">
                  {contactInfo.email.value}
                </span>
                , or use Email Directly anytime.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  name="_honey"
                  value={formState._honey}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20 dark:border-white/15 dark:bg-midnight-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-400 dark:focus:ring-electric-400/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20 dark:border-white/15 dark:bg-midnight-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-400 dark:focus:ring-electric-400/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Regarding entry-level opportunity / internship"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20 dark:border-white/15 dark:bg-midnight-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-400 dark:focus:ring-electric-400/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20 dark:border-white/15 dark:bg-midnight-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-400 dark:focus:ring-electric-400/25"
                  />
                </div>

                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      status.type === 'success'
                        ? 'border-emerald-600/30 bg-emerald-50 text-emerald-900 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200'
                        : status.type === 'error'
                        ? 'border-rose-600/30 bg-rose-50 text-rose-900 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-200'
                        : 'border-amber-600/30 bg-amber-50 text-amber-900 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="interactive-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 dark:from-electric-600 dark:to-orchid-500"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>

                  <a
                    href={buildMailtoHref()}
                    className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-800 hover:bg-blue-50/70 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-electric-400/50 dark:hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4 text-navy-800 dark:text-electric-400" />
                    Email Directly
                  </a>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
