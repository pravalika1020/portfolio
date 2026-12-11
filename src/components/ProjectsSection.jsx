import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  CheckCircle2,
  FolderGit2,
  Award,
  Layers,
  Eye,
  X,
  UserCheck,
} from 'lucide-react';
import { projectsList } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);

  const githubProjects = projectsList.filter((p) => Boolean(p.screenshot));
  const internshipSpotlight = projectsList.filter((p) => !p.screenshot);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-slate-200/80 bg-warm-100/65 py-20 backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-midnight-900/35 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid-midnight pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/3 h-96 w-96 rounded-full bg-electric-500/5 blur-[130px] dark:bg-electric-600/10"
      />

      <div className="section-container relative">
        <SectionHeading
          icon={FolderGit2}
          eyebrow="Projects & Internships"
          title="Featured Projects"
          subtitle="Full-stack web development, data analytics visualization, and MERN Stack internship work."
        />

        {/* Two Main GitHub Projects with Live Screenshots */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {githubProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="min-w-0"
            >
              <TiltCard3D
                className="group glass-panel flex h-full flex-col overflow-hidden p-5 transition-all duration-300 hover:border-navy-800/40 hover:shadow-glow-blue dark:hover:border-electric-400/45 sm:p-6"
                maxTilt={4.5}
              >
                {/* Consistent 16:10 Screenshot Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-midnight-900">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:focus-visible:ring-electric-400"
                    aria-label={`Open interactive preview for ${project.name}`}
                  >
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent dark:from-midnight-950/80" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-slate-900/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      <Eye className="h-3.5 w-3.5 text-electric-400" />
                      Interactive Preview
                    </span>
                  </button>
                </div>

                {/* Card Content */}
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <span className="rounded-full border border-navy-800/20 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-800 dark:border-electric-400/30 dark:bg-electric-500/10 dark:text-electric-400">
                      {project.badge}
                    </span>

                    <h3 className="interactive-heading mt-3 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-orchid-600 dark:text-orchid-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300 sm:text-sm">
                      {project.keyFeatures.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-800 dark:text-electric-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 dark:from-electric-600 dark:to-orchid-500"
                      >
                        <ExternalLink className="h-4 w-4" />
                        View Project
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-800 hover:bg-blue-50/70 dark:border-white/20 dark:bg-white/[0.05] dark:text-white dark:hover:border-electric-400/60 dark:hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* Food Genie GitHub & Internship Spotlight Card */}
        {internshipSpotlight.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55 }}
            className="mt-8"
          >
            <TiltCard3D
              className="group glass-panel overflow-hidden p-5 transition-all duration-300 hover:border-navy-800/40 hover:shadow-glow-blue dark:hover:border-electric-400/45 sm:p-7"
              maxTilt={3}
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-navy-900 lg:col-span-5 dark:border-white/10 dark:bg-midnight-900">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-orchid-600/70 p-6 text-left transition-transform duration-500 group-hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400 dark:from-midnight-900 dark:via-electric-600/20 dark:to-orchid-500/25"
                    aria-label={`Open details for ${project.name}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-blue-100">
                        <Award className="h-3.5 w-3.5" />
                        {project.subtitle}
                      </span>
                      <Layers className="h-5 w-5 text-blue-200" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                        {project.badge}
                      </p>
                      <h4 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                        {project.name}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-200">
                        {project.internshipPeriod} • ID: {project.certificateId}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs text-slate-200">
                      <span>Next.js 15 • TypeScript • Supabase • OpenAI</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-200">
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </span>
                    </div>
                  </button>
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <span className="rounded-full border border-navy-800/20 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-800 dark:border-electric-400/30 dark:bg-electric-500/10 dark:text-electric-400">
                    {project.badge}
                  </span>

                  <h3 className="interactive-heading mt-3 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-orchid-600 dark:text-orchid-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300 sm:text-sm">
                    {project.keyFeatures.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-800 dark:text-electric-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 dark:from-electric-600 dark:to-orchid-500"
                    >
                      <Eye className="h-4 w-4" />
                      View Project &amp; Certificate
                    </button>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-800 hover:bg-blue-50/70 dark:border-white/20 dark:bg-white/[0.05] dark:text-white dark:hover:border-electric-400/60 dark:hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>

      {/* Interactive Project Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} Details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md dark:bg-midnight-950/85"
          onClick={() => setActiveProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-white/15 dark:bg-midnight-900 dark:text-white sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-800 dark:text-electric-400">
                  {activeProject.badge}
                </span>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">{activeProject.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeProject.screenshot && (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-midnight-950">
                <img
                  src={activeProject.screenshot}
                  alt={activeProject.screenshotAlt}
                  className="w-full object-contain"
                />
              </div>
            )}

            {!activeProject.screenshot && activeProject.certificateImage && (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-3 dark:border-white/10 dark:bg-midnight-950">
                <img
                  src={activeProject.certificateImage}
                  alt={`${activeProject.name} Certificate`}
                  className="mx-auto max-h-[55vh] w-auto rounded-lg bg-white object-contain"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {activeProject.shortDescription}
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 dark:text-electric-400">
                <UserCheck className="h-4 w-4" />
                My Contribution
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeProject.contribution}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-5 py-2.5 text-sm font-semibold text-white dark:from-electric-600 dark:to-orchid-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  {activeProject.storyUrl ? 'Open Tableau Dashboard' : 'Open Live Demo'}
                </a>
              )}
              {activeProject.storyUrl && (
                <a
                  href={activeProject.storyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-orchid-600/30 bg-purple-50 px-5 py-2.5 text-sm font-semibold text-orchid-600 hover:bg-purple-100 dark:border-orchid-400/40 dark:bg-orchid-500/15 dark:text-orchid-400 dark:hover:bg-orchid-500/25"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Tableau Story
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              )}
              {activeProject.certificateImage && (
                <a
                  href={activeProject.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-navy-800/30 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-navy-800 hover:bg-blue-100 dark:border-electric-400/40 dark:bg-electric-500/15 dark:text-electric-400 dark:hover:bg-electric-500/25"
                >
                  <Award className="h-4 w-4" />
                  View Certificate
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
