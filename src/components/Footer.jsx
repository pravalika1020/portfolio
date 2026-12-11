import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, contactInfo } from '../data/portfolioData.js';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white/90 py-8 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-midnight-950/80">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400 sm:flex-row">
        <p className="text-center sm:text-left">
          &copy; {new Date().getFullYear()}{' '}
          <span className="font-semibold text-navy-900 dark:text-white">
            {personalInfo.name}
          </span>
          . All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#home" className="transition hover:text-navy-900 dark:hover:text-white">
            Home
          </a>
          <a href="#projects" className="transition hover:text-navy-900 dark:hover:text-white">
            Projects
          </a>
          <a href="#certificates" className="transition hover:text-navy-900 dark:hover:text-white">
            Certificates
          </a>
          <a
            href={`mailto:${contactInfo.email.value}`}
            aria-label="Email Boda Pravalika"
            className="inline-flex items-center gap-1.5 font-medium text-navy-900 transition hover:text-electric-600 dark:text-slate-200 dark:hover:text-electric-400"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
          <a
            href={contactInfo.linkedin.value}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 font-medium text-navy-900 transition hover:text-orchid-600 dark:text-slate-200 dark:hover:text-orchid-400"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={contactInfo.github.value}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-1.5 font-medium text-navy-900 transition hover:text-electric-600 dark:text-slate-200 dark:hover:text-electric-400"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
