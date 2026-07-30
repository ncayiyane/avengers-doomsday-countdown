'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Calendar, Clock } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { trailers } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function Trailers() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="trailers" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Video" title="Official Trailers" subtitle="Every officially released trailer, embedded and ready to play." />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trailers.map((tr, i) => (
          <motion.div
            key={tr.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group glass overflow-hidden rounded-2xl"
          >
            <Dialog>
              <DialogTrigger asChild>
                <button onClick={() => setActive(tr.youtubeId)} className="relative block aspect-video w-full overflow-hidden">
                  <img
                    src={tr.thumbnail}
                    alt={tr.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition group-hover:scale-110 glow-doom">
                      <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary backdrop-blur">
                    {tr.kind}
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl border-border bg-card p-0">
                <div className="aspect-video w-full overflow-hidden rounded-lg">
                  {active && (
                    <iframe
                      src={`https://www.youtube.com/embed/${active}?autoplay=1&rel=0`}
                      title={tr.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <div className="p-4">
              <h3 className="font-display text-sm font-bold">{tr.title}</h3>
              <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {tr.releasedAt}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {tr.runtime}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        New official trailers appear here automatically as Marvel releases them.
      </p>
    </section>
  );
}
