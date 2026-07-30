'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Pin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { news, newsCategories, type NewsItem } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';

export function News() {
  const [filter, setFilter] = useState<(typeof newsCategories)[number]>('Latest');

  const items = useMemo(() => {
    const pinned = news.filter((n) => n.pinned);
    let list: NewsItem[] = filter === 'Latest' ? news : news.filter((n) => n.category === filter);
    const seen = new Set<string>();
    list = [...pinned, ...list].filter((n) => (seen.has(n.id) ? false : (seen.add(n.id), true)));
    return list;
  }, [filter]);

  return (
    <section id="news" className="section-anchor mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Feed" title="Latest News" subtitle="Live updates from trusted entertainment sources." />

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {newsCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-medium transition',
              filter === c ? 'bg-primary text-primary-foreground glow-doom' : 'glass text-muted-foreground hover:text-foreground',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((n, i) => (
          <motion.article
            key={n.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            className="group glass flex flex-col overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-video overflow-hidden">
              <img src={n.image} alt={n.headline} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/40 via-card/10 to-transparent" />
              <span className={cn(
                'absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur',
                n.category === 'Rumours' ? 'bg-amber-500/80 text-white' : 'bg-background/80 text-primary',
              )}>
                {n.category}
              </span>
              {n.pinned && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-[10px] font-bold text-primary-foreground">
                  <Pin className="h-3 w-3" /> Pinned
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display text-base font-bold leading-snug">{n.headline}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{n.summary}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{n.source}</span>
                <span>{n.publishedAt}</span>
              </div>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <a href={n.url} target="_blank" rel="noopener noreferrer">
                  Read More <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </Button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
