import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  CheckCircle2,
  FolderGit2,
  Award,
  Workflow,
  X,
  UserCheck,
  LayoutGrid,
  Presentation,
} from 'lucide-react';
import { projectsList } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';
import ProjectWorkflowDiagram from './ProjectWorkflowDiagram.jsx';
import AnimatedSlideDeck from './AnimatedSlideDeck.jsx';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);
  const [viewMode, setViewMode] = useState('slides');

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const renderActionButtons = (project) => (
    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-white/10">
      <button
        type="button"
        onClick={() => setActiveProject(project)}
        className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 dark:from-electric-600 dark:to-orchid-500"
      >
        <Workflow className="h-3.5 w-3.5" />
        View Workflow
      </button>

      {project.liveDemoUrl && (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy-800/30 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-blue-100 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400 dark:hover:bg-electric-500/25"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {project.storyUrl ? 'Tableau' : 'Live Demo'}
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-navy-800 hover:bg-blue-50/70 dark:border-white/20 dark:bg-white/[0.05] dark:text-white dark:hover:border-electric-400/60 dark:hover:bg-white/10"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
        </a>
      )}
    </div>
  );

  const renderProjectDetails = (project) => (
    <div className="flex flex-1 flex-col justify-between">
      <div>
        <span className="rounded-full border border-navy-800/20 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-800 dark:border-electric-400/30 dark:bg-electric-500/10 dark:text-electric-400">
          {project.badge}
        </span>

        <h3 className="interactive-heading mt-3 text-lg font-bold text-slate-900 dark:text-white sm:text-2xl">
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

        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300 sm:text-sm">
          {project.keyFeatures.map((feature, fIdx) => (
            <li key={fIdx} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-800 dark:text-electric-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {renderActionButtons(project)}
    </div>
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-slate-200/70 bg-transparent py-20 transition-colors duration-300 dark:border-white/10 sm:py-24"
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
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            icon={FolderGit2}
            eyebrow="Projects & Internships"
            title="Featured Projects"
            subtitle="Interactive system workflows for my full-stack web apps, AI platform, and Tableau BI internship."
          />

          {/* Slides / Grid View Toggle */}
          <div className="inline-flex w-fit rounded-xl border border-slate-200 bg-white/90 p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <button
              type="button"
              onClick={() => setViewMode('slides')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'slides'
                  ? 'bg-navy-900 text-white dark:bg-electric-600 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              Slides
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-navy-900 text-white dark:bg-electric-600 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              View All
            </button>
          </div>
        </div>

        {/* One-After-One Animated Slide Deck (Default) */}
        {viewMode === 'slides' ? (
          <div className="mt-10">
            <AnimatedSlideDeck
              items={projectsList}
              deckLabel="Featured Projects Showcase"
              pausedExternal={Boolean(activeProject)}
              getLabel={(p) => p.name}
              renderSlide={(project) => (
                <TiltCard3D
                  className="glass-panel rounded-t-none border-t-0 p-5 sm:p-7"
                  maxTilt={2.5}
                >
                  <div className="grid items-center gap-7 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <ProjectWorkflowDiagram
                        projectId={project.id}
                        steps={project.workflow}
                        projectName={project.name}
                        onInspect={() => setActiveProject(project)}
                      />
                    </div>
                    <div className="min-w-0 lg:col-span-6">
                      {renderProjectDetails(project)}
                    </div>
                  </div>
                </TiltCard3D>
              )}
            />
          </div>
        ) : (
          /* Staggered One-by-One Grid View */
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projectsList.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.14 }}
                className="min-w-0"
              >
                <TiltCard3D
                  className="group glass-panel flex h-full flex-col overflow-hidden p-5 transition-all duration-300 hover:border-navy-800/40 hover:shadow-glow-blue dark:hover:border-electric-400/45"
                  maxTilt={4}
                >
                  <ProjectWorkflowDiagram
                    projectId={project.id}
                    steps={project.workflow}
                    projectName={project.name}
                    onInspect={() => setActiveProject(project)}
                  />
                  <div className="mt-5 flex flex-1 flex-col">
                    {renderProjectDetails(project)}
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Workflow & Contribution Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} Workflow Details`}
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

            <div className="mt-5">
              <ProjectWorkflowDiagram
                projectId={activeProject.id}
                steps={activeProject.workflow}
                projectName={activeProject.name}
              />
            </div>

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
