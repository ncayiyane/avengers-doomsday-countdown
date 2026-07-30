'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { characters } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function CharacterDatabase() {
  const [q, setQ] = useState('');
  const list = useMemo(
    () => characters.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.alias.toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  return (
    <section id="characters" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Database" title="Character Database" subtitle="Every confirmed character in the Doomsday saga." />

      <div className="mx-auto mt-8 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search characters..." className="pl-9" />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <motion.article
            key={c.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            className="group glass overflow-hidden rounded-2xl"
          >
            <div className="flex gap-4 p-4">
              <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl">
                <img src={c.photo} alt={c.alias} className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold">{c.alias}</h3>
                <p className="text-xs text-primary">{c.name}</p>
                <span className="mt-1 inline-block rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">{c.universe}</span>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{c.bio}</p>
              </div>
            </div>
            <div className="space-y-2.5 border-t border-border/60 p-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Abilities</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {c.abilities.map((a) => (
                    <span key={a} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">{a}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Relationships</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.relationships.join(' · ')}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Appearances</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.appearances.join(' · ')}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {list.length === 0 && (
        <div className="mt-10 text-center text-muted-foreground">
          <Users className="mx-auto h-10 w-10 opacity-40" />
          <p className="mt-2 text-sm">No characters match "{q}".</p>
        </div>
      )}
    </section>
  );
}
