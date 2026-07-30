'use client';

import { motion } from 'framer-motion';
import * as Lucide from 'lucide-react';
import { timeline } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';

export function Timeline() {
  return (
    <section id="timeline" className="section-anchor mx-auto max-w-4xl px-4 py-20">
      <SectionHeading eyebrow="Journey" title="The Road to Doomsday" subtitle="Major milestones from announcement to release day." />

      <div className="relative mt-12 pl-8">
        <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent" />
        {timeline.map((e, i) => {
          const Icon = (Lucide as any)[e.icon] ?? Lucide.Circle;
          const done = e.status === 'done';
          return (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="relative mb-10 last:mb-0"
            >
              <span
                className={cn(
                  'absolute -left-[1.65rem] grid h-6 w-6 place-items-center rounded-full ring-4 ring-background',
                  done ? 'bg-primary text-primary-foreground' : 'glass text-muted-foreground',
                )}
              >
                <Icon className="h-3 w-3" />
              </span>
              <div className="glass rounded-xl p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide">{e.title}</h3>
                  <span className={cn('text-xs font-medium', done ? 'text-primary' : 'text-muted-foreground')}>{e.date}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{e.description}</p>
                <span
                  className={cn(
                    'mt-3 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
                    done ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {done ? 'Completed' : 'Upcoming'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
