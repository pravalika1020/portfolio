import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { educationList } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-b border-slate-200/80 bg-warm-50/75 py-20 backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-midnight-950/35 sm:py-24"
    >
      <div className="section-container relative">
        <SectionHeading
          icon={GraduationCap}
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="Academic background and verified program credentials."
        />

        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Animated Glowing Vertical Timeline Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-navy-800 via-electric-500 to-transparent dark:from-electric-400 dark:via-orchid-400 sm:left-3.5"
          />

          <div className="space-y-8">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Pulsing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-navy-800 bg-warm-50 shadow-glow-blue dark:border-electric-400 dark:bg-midnight-950 sm:-left-[34px]"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-navy-800 opacity-35 dark:bg-electric-400 dark:opacity-40" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-navy-800 dark:bg-electric-400" />
                </span>

                <TiltCard3D
                  className="glass-panel p-6 transition-colors hover:border-navy-800/35 sm:p-8 dark:hover:border-electric-400/40"
                  maxTilt={3.5}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400">
                        <GraduationCap className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="interactive-heading text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                          {edu.qualification}
                        </h3>
                        <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-navy-800 dark:text-electric-400">
                          <Building2 className="h-4 w-4 shrink-0" />
                          <span>{edu.institution}</span>
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orchid-600/25 bg-purple-50 px-3.5 py-1.5 text-xs font-semibold text-orchid-600 dark:border-orchid-400/30 dark:bg-orchid-500/15 dark:text-orchid-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.academicYear}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 dark:border-white/10 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Relevant Details
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {edu.details}
                      </p>
                    </div>

                    {edu.verifiedBadge && (
                      <div className="flex items-center sm:col-span-4 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>{edu.verifiedBadge}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
