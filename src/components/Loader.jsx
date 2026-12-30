import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (!first) return;
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setFirst(false), 350); }
      setProgress(Math.floor(p));
    }, 90);
    return () => clearInterval(t);
  }, []);

  return (
    <AnimatePresence>
      {first && (
        <motion.div
          className="fixed inset-0 z-[100] bg-navy-950 flex flex-col items-center justify-center"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="font-serif-display text-ivory-50 text-2xl md:text-4xl"
          >
            ESTATE <span className="text-gold-gradient">AVENUE</span>
          </motion.div>
          <div className="mt-8 w-56 h-px bg-white/15 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gold-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 text-ivory-200/60 text-xs tracking-[0.3em] uppercase">{progress}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
