'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-black"
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
        >
          {/* Wallpaper background, dimmed */}
          <div className="absolute inset-0">
            <img
              src="/Avengers_DoomsDay_Wallpaper.webp"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-black/60" />
            {/* Green bottom glow */}
            <div className="absolute bottom-0 left-1/2 h-40 w-[80vw] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          </div>

          {/* Logo centred */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative w-full max-w-sm px-8 sm:max-w-md"
          >
            <img
              src="/Avengers_DoomsDay_Wallpaper.webp"
              alt="Avengers: Doomsday"
              className="w-full rounded-xl object-cover shadow-2xl"
              style={{ aspectRatio: '16/7', objectPosition: 'center 45%' }}
            />
            {/* Rim glow */}
            <div className="absolute -bottom-3 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-full bg-primary/30 blur-xl" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative mt-8 font-display text-xs uppercase tracking-[0.55em] text-muted-foreground"
          >
            Assembling
          </motion.p>

          {/* Green progress bar */}
          <motion.div
            className="relative mt-4 h-0.5 w-44 overflow-hidden rounded-full bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full rounded-full bg-primary"
              style={{ boxShadow: '0 0 10px hsl(142 76% 42% / 0.9)' }}
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
