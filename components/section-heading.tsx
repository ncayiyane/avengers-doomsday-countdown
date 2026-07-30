'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <span className="font-display text-xs uppercase tracking-[0.4em] text-primary">{eyebrow}</span>
      <h2 className={cn('mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl')}>{title}</h2>
      {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}
