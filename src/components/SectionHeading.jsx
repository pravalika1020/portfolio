import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ icon: Icon, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl"
    >
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-navy-800/20 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-800 dark:border-electric-400/30 dark:bg-electric-500/10 dark:text-electric-400">
          {Icon && <Icon className="h-3.5 w-3.5" />}
          <span>{eyebrow}</span>
        </div>
      </div>

      <h2 className="interactive-heading mt-3 block w-fit text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        style={{ originX: 0 }}
        className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-navy-800 via-electric-500 to-orchid-500 dark:from-electric-500 dark:via-orchid-500 dark:to-electric-400"
      />

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
