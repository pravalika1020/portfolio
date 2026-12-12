import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 48 : -48,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -48 : 48,
    scale: 0.985,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * Reusable interactive slide deck presenting items one after another with
 * directional animations, auto-advance (paused on hover/focus/modal), and instant jump tabs.
 */
export default function AnimatedSlideDeck({
  items = [],
  renderSlide,
  getLabel,
  deckLabel = 'Showcase slides',
  resetKey = '',
  pausedExternal = false,
  intervalMs = 5200,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setIndex(0);
    setDirection(1);
  }, [resetKey]);

  const safeIndex = items.length > 0 ? index % items.length : 0;
  const activeItem = items[safeIndex];

  const goNext = () => {
    if (items.length <= 1) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % items.length);
  };

  const goPrev = () => {
    if (items.length <= 1) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goTo = (targetIdx) => {
    if (targetIdx === safeIndex || targetIdx < 0 || targetIdx >= items.length) return;
    setDirection(targetIdx > safeIndex ? 1 : -1);
    setIndex(targetIdx);
  };

  useEffect(() => {
    if (!isPlaying || isHovered || pausedExternal || items.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, pausedExternal, items.length, intervalMs]);

  if (!activeItem) return null;

  const autoAnimating = isPlaying && !isHovered && !pausedExternal && items.length > 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={deckLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="space-y-4"
    >
      {/* Top Deck Progress & Slide Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center rounded-lg border border-navy-800/20 bg-blue-50 px-2.5 py-1 text-navy-900 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400">
            Slide 0{safeIndex + 1} / 0{items.length}
          </span>
          <span className="hidden text-slate-500 dark:text-slate-400 sm:inline">
            {autoAnimating ? 'Auto-playing • Hover to pause' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause automatic slide advance' : 'Resume automatic slide advance'}
            className="interactive-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-navy-800/40 hover:text-navy-900 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-electric-400/45 dark:hover:text-white"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="interactive-btn inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm hover:border-navy-800/40 hover:text-navy-900 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-electric-400/45 dark:hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="interactive-btn inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm hover:border-navy-800/40 hover:text-navy-900 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-electric-400/45 dark:hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Animated Slide Stage */}
      <div className="relative overflow-hidden rounded-2xl">
        {/* Progress Bar */}
        <div
          aria-hidden="true"
          className="h-1 w-full overflow-hidden rounded-t-2xl bg-slate-200/80 dark:bg-white/10"
        >
          {autoAnimating ? (
            <motion.div
              key={`progress-${safeIndex}-${resetKey}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: intervalMs / 1000, ease: 'linear' }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-navy-800 via-electric-500 to-orchid-500 dark:from-electric-400 dark:to-orchid-400"
            />
          ) : (
            <div
              className="h-full bg-gradient-to-r from-navy-800 to-electric-500 transition-all duration-300 dark:from-electric-400 dark:to-orchid-400"
              style={{ width: `${((safeIndex + 1) / items.length) * 100}%` }}
            />
          )}
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeItem.id || safeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {renderSlide(activeItem, safeIndex)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Clickable Slide Pills for Instant Recruiter Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        {items.map((item, idx) => {
          const isActive = idx === safeIndex;
          const label = getLabel ? getLabel(item, idx) : `Slide ${idx + 1}`;
          return (
            <button
              key={item.id || idx}
              type="button"
              onClick={() => goTo(idx)}
              aria-current={isActive ? 'true' : undefined}
              className={`interactive-btn inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'border-navy-800 bg-navy-900 text-white shadow-sm dark:border-electric-400/60 dark:bg-electric-600 dark:text-white'
                  : 'border-slate-200 bg-white/85 text-slate-600 hover:border-navy-800/35 hover:text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-electric-400/40 dark:hover:text-white'
              }`}
            >
              <span
                className={`inline-flex h-4 min-w-[16px] items-center justify-center rounded px-1 text-[10px] font-bold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-white/10 dark:text-slate-300'
                }`}
              >
                0{idx + 1}
              </span>
              <span className="max-w-[180px] truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
