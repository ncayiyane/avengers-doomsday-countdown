'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { universes, type Universe } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';

export function Multiverse() {
  const [selected, setSelected] = useState<Universe | null>(null);

  return (
    <section id="multiverse" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Explore" title="Multiverse Map" subtitle="Click a universe to discover its heroes." />

      <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-3xl glass">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--avengers)/0.1),transparent_70%)]" />

        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          {universes.map((u, i) =>
            universes.slice(i + 1).map((u2, j) => (
              <motion.line
                key={`${u.id}-${u2.id}`}
                x1={`${u.x}%`}
                y1={`${u.y}%`}
                x2={`${u2.x}%`}
                y2={`${u2.y}%`}
                stroke="hsl(var(--accent))"
                strokeWidth={0.5}
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: (i + j) * 0.1 }}
              />
            )),
          )}
        </svg>

        {universes.map((u, i) => (
          <motion.button
            key={u.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${u.x}%`, top: `${u.y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: 'spring' }}
            onClick={() => setSelected(u)}
          >
            <span className="relative grid place-items-center">
              <span className="absolute h-12 w-12 rounded-full animate-pulse-ring" style={{ background: u.color, opacity: 0.3 }} />
              <span
                className={cn(
                  'relative grid h-10 w-10 place-items-center rounded-full text-[10px] font-bold text-white shadow-lg transition hover:scale-125',
                )}
                style={{ background: u.color, boxShadow: `0 0 20px ${u.color}` }}
              >
                {u.designation.split('-')[1] ?? u.designation.slice(0, 3)}
              </span>
            </span>
            <span className="mt-1 block whitespace-nowrap text-center text-[10px] font-medium text-muted-foreground">{u.name}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass-strong mx-auto mt-6 max-w-md rounded-2xl p-5"
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: selected.color }} />
              <h3 className="font-display text-sm font-bold uppercase tracking-wide">{selected.name}</h3>
              <span className="ml-auto text-xs text-muted-foreground">{selected.designation}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{selected.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {selected.heroes.map((h) => (
                <span key={h} className="rounded-full bg-muted px-2.5 py-1 text-xs">{h}</span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
