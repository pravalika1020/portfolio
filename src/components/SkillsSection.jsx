import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';

const CATEGORY_ICONS = {
  'programming-languages': Code2,
  'frontend-development': Layout,
  'backend-development': Server,
  database: Database,
  'tools-and-technologies': Wrench,
};

export default function SkillsSection() {
  const [hoveredEvidence, setHoveredEvidence] = useState({});

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-slate-200/80 bg-warm-100/65 py-20 backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-midnight-900/35 sm:py-24"
    >
      <div className="section-container relative">
        <SectionHeading
          icon={Code2}
          eyebrow="Technical Skills"
          title="Verified Technologies & Tools"
          subtitle="Core skills applied across my GitHub projects, internships, and coursework."
        />

        {/* Balanced 6-Column Bento Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isPurple = category.accent === 'purple';

            const BENTO_PLACEMENT = {
              'frontend-development': 'lg:col-span-2 lg:order-1',
              'backend-development': 'lg:col-span-2 lg:order-2',
              database: 'lg:col-span-2 lg:order-3',
              'programming-languages': 'lg:col-span-3 lg:order-4',
              'tools-and-technologies': 'lg:col-span-3 lg:order-5',
            };

            const activeHint = hoveredEvidence[category.id];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`min-w-0 ${BENTO_PLACEMENT[category.id] || 'lg:col-span-2'}`}
              >
                <TiltCard3D
                  className="group glass-panel relative flex h-full flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:border-navy-800/35 hover:shadow-glow-blue dark:hover:border-electric-400/40"
                  maxTilt={4.5}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] ${
                      isPurple
                        ? 'bg-gradient-to-r from-orchid-600 via-electric-500 to-orchid-400 dark:from-orchid-500 dark:via-electric-400'
                        : 'bg-gradient-to-r from-navy-800 via-electric-500 to-orchid-400 dark:from-electric-500 dark:via-orchid-400'
                    }`}
                  />

                  <div>
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isPurple
                            ? 'border-orchid-600/20 bg-purple-50 text-orchid-600 dark:border-orchid-400/35 dark:bg-orchid-500/20 dark:text-orchid-400'
                            : 'border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/35 dark:bg-electric-500/20 dark:text-electric-400'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="interactive-heading text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>

                    {/* Clean Scannable Skill Pills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredEvidence((prev) => ({
                              ...prev,
                              [category.id]: `${skill.name}: ${skill.evidence}`,
                            }))
                          }
                          onFocus={() =>
                            setHoveredEvidence((prev) => ({
                              ...prev,
                              [category.id]: `${skill.name}: ${skill.evidence}`,
                            }))
                          }
                          className="interactive-btn rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-navy-800/40 hover:bg-blue-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-white/10 dark:bg-midnight-900/75 dark:text-slate-200 dark:hover:border-electric-400/45 dark:hover:bg-white/[0.08] dark:hover:text-white dark:focus-visible:ring-electric-400"
                        >
                          {skill.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subtle 1-line Evidence Note */}
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                    {activeHint || `${category.items[0].name} • ${category.items[0].evidence}`}
                  </p>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
