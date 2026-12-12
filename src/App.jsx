import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import GlobalCanvas3D from './components/GlobalCanvas3D.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TechStackStrip from './components/TechStackStrip.jsx';
import AboutSection from './components/AboutSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import CertificatesSection from './components/CertificatesSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

const SECTION_IDS = ['home', 'about', 'skills', 'education', 'projects', 'certificates', 'contact'];

function getInitialTheme() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(getInitialTheme);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      if (next === 'dark') {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      }
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {
        // Storage unavailable
      }
      return next;
    });
  };

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-warm-50 text-slate-800 transition-colors duration-300 dark:bg-midnight-950 dark:text-slate-100">
        {/* Continuous Studio Aura Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_12%_18%,_rgba(37,99,235,0.12),_transparent_42%),radial-gradient(circle_at_88%_22%,_rgba(124,58,237,0.10),_transparent_44%),radial-gradient(circle_at_50%_85%,_rgba(56,189,248,0.08),_transparent_48%)] dark:bg-[radial-gradient(circle_at_12%_18%,_rgba(37,99,235,0.18),_transparent_42%),radial-gradient(circle_at_88%_22%,_rgba(139,92,246,0.15),_transparent_44%),radial-gradient(circle_at_50%_85%,_rgba(14,165,233,0.10),_transparent_48%)]"
        />
        <GlobalCanvas3D theme={theme} />
        <LoadingScreen />
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-electric-600"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10 flex-1">
          <Hero theme={theme} />
          <TechStackStrip />
          <AboutSection />
          <SkillsSection />
          <EducationSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
