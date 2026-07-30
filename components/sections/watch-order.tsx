'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Clock, Calendar, CheckCircle2, Circle } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { watchOrder } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'doomsday:watched';

export function WatchOrder() {
  const [watched, setWatched] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    try {
      setWatched(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'));
    } catch {
      setWatched({});
    }
  }, []);

  const toggle = (id: string) => {
    setWatched((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const watchedCount = Object.values(watched).filter(Boolean).length;
  const progress = Math.round((watchedCount / watchOrder.length) * 100);

  return (
    <section id="watch" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Preparation" title="Watch Before Doomsday" subtitle="The essential Marvel viewing order to get ready for the event." />

      <div className="mx-auto mt-8 max-w-md">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Your progress</span>
          <span className="font-semibold text-primary">{watchedCount}/{watchOrder.length} · {progress}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {watchOrder.map((m, i) => {
          const isWatched = !!watched[m.id];
          return (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
              className={cn('group glass flex flex-col overflow-hidden rounded-2xl', isWatched && 'ring-1 ring-primary/40')}
            >
              <div className="relative aspect-[2/3] overflow-hidden">
                <img src={m.poster} alt={m.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent backdrop-blur">
                  {m.phase}
                </span>
                <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-bold text-amber-400 backdrop-blur">
                  <Star className="h-3 w-3 fill-current" /> {m.imdb}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-display text-sm font-bold leading-tight">{m.title}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {m.year}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {m.runtime}</span>
                </div>
                <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">{m.synopsis}</p>
                <div className="mt-2">
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px]">{m.streaming}</span>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button onClick={() => setActive(m.trailerId)} className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">
                        <Play className="h-3 w-3 fill-current" /> Trailer
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl border-border bg-card p-0">
                      <div className="aspect-video w-full overflow-hidden rounded-lg">
                        {active && (
                          <iframe
                            src={`https://www.youtube.com/embed/${active}?autoplay=1&rel=0`}
                            title={m.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                  <button onClick={() => toggle(m.id)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground">
                    {isWatched ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4" />}
                    {isWatched ? 'Watched' : 'Mark'}
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
