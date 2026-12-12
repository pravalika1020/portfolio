import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin } from 'lucide-react';
import {
  personalInfo,
  contactInfo,
  projectsList,
  certificatesList,
} from '../data/portfolioData.js';
import HeroScene3D from './HeroScene3D.jsx';

export default function Hero({ theme = 'light' }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-slate-200/80 bg-transparent pb-16 pt-28 transition-colors duration-300 dark:border-white/10 sm:pt-32"
    >
      {/* Subtle Studio Spotlight Behind 3D Stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,_rgba(59,130,246,0.14),_transparent_48%)] dark:bg-[radial-gradient(ellipse_at_75%_45%,_rgba(59,130,246,0.20),_transparent_48%)]"
      />

      <div className="section-container relative z-10 w-full">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Concise Intro */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-navy-800/20 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy-800 backdrop-blur-md dark:border-electric-400/25 dark:bg-white/[0.04] dark:text-electric-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
                <span>{personalInfo.shortTitle}</span>
                <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                  •
                </span>
                <span className="text-slate-700 dark:text-slate-200">{personalInfo.experienceLevel}</span>
              </div>
            </div>

            <h1 className="interactive-heading mt-6 block w-fit text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              {personalInfo.greeting}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-navy-900 via-electric-600 to-orchid-600 bg-clip-text text-xl font-bold text-transparent dark:from-electric-400 dark:via-white dark:to-orchid-400 sm:text-2xl">
              {personalInfo.shortTitle}
            </p>

            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-800 dark:font-normal dark:text-slate-200 sm:text-lg">
              {personalInfo.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="interactive-btn group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-electric-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:from-electric-600 dark:to-orchid-500 dark:focus-visible:ring-electric-400"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-navy-800 hover:bg-blue-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-white/20 dark:bg-white/[0.05] dark:text-white dark:hover:border-electric-400/50 dark:hover:bg-white/10 dark:focus-visible:ring-electric-400"
              >
                <Mail className="h-4 w-4 text-navy-800 dark:text-electric-400" />
                Let&apos;s Connect
              </a>
            </div>

            {/* Clean Social Profile Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect:
              </span>
              <a
                href={contactInfo.github.value}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-navy-800/40 hover:bg-blue-50/60 hover:text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-electric-400/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-navy-800 dark:text-electric-400" />
                GitHub
              </a>
              <a
                href={contactInfo.linkedin.value}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-orchid-600/40 hover:bg-purple-50/60 hover:text-orchid-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-orchid-400/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-orchid-600 dark:text-orchid-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${contactInfo.email.value}`}
                className="interactive-btn inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-navy-800/40 hover:bg-blue-50/60 hover:text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-electric-400/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-navy-800 dark:text-electric-400" />
                {contactInfo.email.value}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Realistic 3D Full-Stack Developer Scene (No text clutter) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-purple-500/15 blur-3xl dark:from-electric-500/20 dark:via-blue-500/10 dark:to-orchid-500/20"
              />
              <HeroScene3D theme={theme} />

              {/* Subtle Minimal Snapshot Bar */}
              <div className="mx-auto mt-1 grid max-w-md grid-cols-3 gap-2 rounded-2xl border border-slate-200/90 bg-white/80 p-2.5 text-center shadow-glass backdrop-blur-md dark:border-white/10 dark:bg-midnight-900/75 dark:shadow-glass-dark">
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                    {projectsList.length}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Projects
                  </p>
                </div>
                <div className="border-x border-slate-200 dark:border-white/10">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                    2
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Internships
                  </p>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                    {certificatesList.length}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Key Certs
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
