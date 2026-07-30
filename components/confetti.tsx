'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#ef4444', '#3b82f6', '#f59e0b', '#22c55e', '#a855f7', '#ec4899'];

export function Confetti() {
  const [show, setShow] = useState(false);
  const [pieces] = useState(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
      color: COLORS[i % COLORS.length],
      rotate: Math.random() * 360,
      size: 6 + Math.random() * 6,
    })),
  );

  useEffect(() => {
    const released = new Date('2026-12-18T00:00:00').getTime();
    if (Date.now() >= released) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 6000);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="pointer-events-none fixed inset-0 z-[180] overflow-hidden" exit={{ opacity: 0 }}>
          {pieces.map((p) => (
            <motion.span
              key={p.id}
              className="absolute top-0"
              style={{ left: `${p.x}%`, width: p.size, height: p.size * 0.4, background: p.color, borderRadius: 2 }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{ y: '110vh', opacity: [1, 1, 0], rotate: p.rotate }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
