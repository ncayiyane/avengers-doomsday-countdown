'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

export function Particles({ count = 40, className = '' }: { count?: number; className?: string }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: Math.random() * 20,
        duration: 12 + Math.random() * 18,
        hue: Math.random() > 0.5 ? 'doom' : 'avengers',
      })),
    [count],
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className={`absolute bottom-0 rounded-full ${d.hue === 'doom' ? 'bg-primary' : 'bg-accent'}`}
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            filter: 'blur(0.5px)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-110vh', opacity: [0, 0.8, 0.8, 0] }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
