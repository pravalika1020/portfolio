import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-warm-50 dark:bg-midnight-950"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-navy-800/20 bg-gradient-to-br from-navy-900 to-navy-700 shadow-glow-blue dark:border-electric-400/40 dark:from-electric-600/20 dark:via-midnight-800 dark:to-orchid-500/20"
          >
            <span className="text-2xl font-extrabold tracking-tight text-white dark:bg-gradient-to-r dark:from-white dark:via-electric-400 dark:to-orchid-400 dark:bg-clip-text dark:text-transparent">
              BP
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 dark:text-slate-400"
          >
            Boda Pravalika
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
