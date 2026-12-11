import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { personalInfo, contactInfo, projectsList, certificatesList } from '../data/portfolioData.js';
import TiltCard3D from './TiltCard3D.jsx';

export default function Hero() {
  const featured = projectsList[0];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-slate-200/80 bg-transparent pb-16 pt-28 transition-colors duration-300 dark:border-white/10 sm:pt-32"
    >
      {/* Subtle Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.08),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(109,40,217,0.06),_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(59,130,246,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(139,92,246,0.10),_transparent_55%)]"
      />

      <div className="section-container relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Concise Intro */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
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

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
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

          {/* Right Column: Realistic 3D-Tilting Featured Project Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <TiltCard3D
              maxTilt={5}
              className="glass-panel overflow-hidden p-4 transition-colors hover:border-navy-800/35 hover:shadow-glow-blue dark:hover:border-electric-400/40 sm:p-5"
            >
              {/* Browser Mockup Frame */}
              <div
                style={{ transform: 'translateZ(14px)' }}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-sm dark:border-white/10"
              >
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">
                    Featured Work • {featured.name}
                  </span>
                  <span className="w-5" />
                </div>

                <a
                  href={featured.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[16/10] w-full overflow-hidden"
                >
                  <img
                    src={featured.screenshot}
                    alt={featured.screenshotAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <ExternalLink className="h-3 w-3 text-electric-400" />
                    Live Demo
                  </span>
                </a>
              </div>

              {/* Concise 3-Stat Snapshot Strip */}
              <div
                style={{ transform: 'translateZ(18px)' }}
                className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50/85 p-3 text-center dark:border-white/10 dark:bg-midnight-950/65"
              >
                <div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">
                    {projectsList.length}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Projects</p>
                </div>
                <div className="border-x border-slate-200 dark:border-white/10">
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">2</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Internships</p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">
                    {certificatesList.length}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Key Certs</p>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
