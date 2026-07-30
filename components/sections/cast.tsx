'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cast } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function Cast() {
  const [q, setQ] = useState('');
  const list = useMemo(
    () => cast.filter((c) => c.actor.toLowerCase().includes(q.toLowerCase()) || c.character.toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  return (
    <section id="cast" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Ensemble" title="The Cast" subtitle="The heroes and villains assembling for Doomsday." />

      <div className="mx-auto mt-8 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search actors or characters..." className="pl-9" />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c, i) => (
          <motion.article
            key={c.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
            className="group glass overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img src={c.photo} alt={c.actor} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/40 via-card/10 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="font-display text-sm font-bold">{c.actor}</p>
                <p className="text-xs text-primary">{c.character}</p>
              </div>
            </div>
            <div className="p-4">
              <p className="line-clamp-3 text-xs text-muted-foreground">{c.bio}</p>
              <div className="mt-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">MCU Appearances</p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {c.appearances.map((a) => (
                    <span key={a} className="rounded-full bg-muted px-2 py-0.5 text-[10px]">{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-sm text-muted-foreground">No cast members match "{q}".</p>}
    </section>
  );
}
