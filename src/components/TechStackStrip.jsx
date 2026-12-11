import React from 'react';

const STACK_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript (ES6+)',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Supabase',
  'Prisma ORM',
  'MongoDB',
  'Tailwind CSS',
  'Python',
  'Tableau',
  'VS Code',
  'Git & GitHub',
  'Antigravity',
  'Vercel',
];

export default function TechStackStrip() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      aria-label="Verified technology strip"
      className="hover:pause-marquee relative overflow-hidden border-b border-slate-200/80 bg-warm-100/90 py-4 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-midnight-900/90"
    >
      {/* Side Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-warm-100 to-transparent dark:from-midnight-900 sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-warm-100 to-transparent dark:from-midnight-900 sm:w-28"
      />

      <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-700 shadow-sm transition hover:border-navy-800/40 hover:text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-electric-400/40 dark:hover:text-white sm:text-sm">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  idx % 2 === 0
                    ? 'bg-navy-800 dark:bg-electric-400'
                    : 'bg-orchid-600 dark:bg-orchid-400'
                }`}
              />
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
