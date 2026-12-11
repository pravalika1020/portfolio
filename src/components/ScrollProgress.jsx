import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-gradient-to-r from-navy-800 via-electric-500 to-orchid-500 dark:from-electric-500 dark:via-orchid-500 dark:to-electric-400"
      />

      {showTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="interactive-btn fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-navy-900 shadow-glass backdrop-blur-md hover:border-navy-800/40 hover:bg-navy-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-electric-400/35 dark:bg-midnight-800/90 dark:text-white dark:shadow-glow-blue dark:hover:border-electric-400 dark:hover:bg-electric-600 dark:focus-visible:ring-electric-400"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </>
  );
}
