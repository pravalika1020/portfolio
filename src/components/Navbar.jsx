import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:h-16 sm:px-6 ${
          scrolled
            ? 'border-slate-200/90 bg-white/90 shadow-glass backdrop-blur-xl dark:border-white/15 dark:bg-midnight-900/85 dark:shadow-glass-dark'
            : 'border-slate-200/70 bg-white/75 backdrop-blur-md dark:border-white/10 dark:bg-midnight-900/55'
        }`}
      >
        <a
          href="#home"
          className="interactive-btn flex shrink-0 items-center gap-2.5 rounded-lg text-base font-bold tracking-tight text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:text-white dark:focus-visible:ring-electric-400 sm:text-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-navy-800/20 bg-gradient-to-br from-navy-900 to-navy-700 text-sm font-extrabold text-white shadow-sm dark:border-electric-400/40 dark:from-electric-600/30 dark:to-orchid-500/30">
            BP
          </span>
          <span className="whitespace-nowrap">Boda Pravalika</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`interactive-nav-link relative z-10 block rounded-xl px-2.5 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:focus-visible:ring-electric-400 lg:px-3.5 ${
                    isActive
                      ? 'font-semibold text-navy-900 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-navy-800/15 bg-blue-50/95 shadow-sm dark:border-electric-400/35 dark:bg-electric-600/20"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Switcher + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="interactive-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-navy-800/30 hover:bg-blue-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-electric-400/50 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-electric-400"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-navy-800" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-electric-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          id="mobile-nav-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-glass backdrop-blur-xl dark:border-white/15 dark:bg-midnight-900/95 dark:shadow-glass-dark lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-navy-800/15 bg-blue-50 font-semibold text-navy-900 dark:border-electric-400/30 dark:bg-electric-500/20 dark:text-white'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}
    </header>
  );
}
