import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, Briefcase, Compass, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';

const HIGHLIGHT_ICONS = [Briefcase, Code2, Compass, Award];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-warm-50/75 py-20 backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-midnight-950/35 sm:py-24"
    >
      <div className="section-container relative">
        <SectionHeading
          icon={User}
          eyebrow="About Me"
          title="Building Clean, Practical Applications"
        />

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Concise 3-4 Line Intro + Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 space-y-5 lg:col-span-6"
          >
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
              {personalInfo.aboutIntro}
            </p>

            <TiltCard3D
              maxTilt={3}
              className="rounded-2xl border border-slate-200 border-l-4 border-l-navy-800 bg-white/90 p-5 shadow-glass backdrop-blur-md transition-colors dark:border-electric-400/25 dark:border-l-electric-500 dark:bg-white/[0.04] dark:shadow-glass-dark"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-electric-400">
                Career Objective
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {personalInfo.careerObjective}
              </p>
            </TiltCard3D>
          </motion.div>

          {/* Right: 2x2 Compact 3D Bento Cards */}
          <div className="min-w-0 grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {personalInfo.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              const isPurple = idx % 2 === 1;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="min-w-0"
                >
                  <TiltCard3D
                    maxTilt={5}
                    className="group glass-panel relative flex h-full flex-col justify-between overflow-hidden p-5 transition-colors hover:border-navy-800/35 hover:shadow-glow-blue dark:hover:border-electric-400/45"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] ${
                        isPurple
                          ? 'bg-gradient-to-r from-orchid-600 to-electric-500 dark:from-orchid-500 dark:to-electric-400'
                          : 'bg-gradient-to-r from-navy-800 to-orchid-500 dark:from-electric-500 dark:to-orchid-400'
                      }`}
                    />

                    <span
                      style={{ transform: 'translateZ(16px)' }}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                        isPurple
                          ? 'border-orchid-600/20 bg-purple-50 text-orchid-600 dark:border-orchid-400/35 dark:bg-orchid-500/15 dark:text-orchid-400'
                          : 'border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <div style={{ transform: 'translateZ(12px)' }} className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
