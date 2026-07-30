'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Film, User, Newspaper, Play } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cast, characters, news, trailers, watchOrder } from '@/lib/data';

type Result = {
  id: string;
  label: string;
  sub: string;
  type: 'Movie' | 'Character' | 'Actor' | 'News' | 'Trailer';
  href: string;
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo<Result[]>(() => {
    if (!q.trim()) return [];
    const t = q.toLowerCase();
    const out: Result[] = [];
    watchOrder.forEach((m) => {
      if (m.title.toLowerCase().includes(t)) out.push({ id: `m-${m.id}`, label: m.title, sub: `Movie · ${m.year}`, type: 'Movie', href: '#watch' });
    });
    characters.forEach((c) => {
      if (c.name.toLowerCase().includes(t) || c.alias.toLowerCase().includes(t))
        out.push({ id: `c-${c.id}`, label: c.alias, sub: `Character · ${c.name}`, type: 'Character', href: '#characters' });
    });
    cast.forEach((c) => {
      if (c.actor.toLowerCase().includes(t) || c.character.toLowerCase().includes(t))
        out.push({ id: `a-${c.id}`, label: c.actor, sub: `Actor · ${c.character}`, type: 'Actor', href: '#cast' });
    });
    news.forEach((n) => {
      if (n.headline.toLowerCase().includes(t)) out.push({ id: `n-${n.id}`, label: n.headline.slice(0, 60), sub: `News · ${n.source}`, type: 'News', href: '#news' });
    });
    trailers.forEach((tr) => {
      if (tr.title.toLowerCase().includes(t)) out.push({ id: `t-${tr.id}`, label: tr.title, sub: 'Trailer', type: 'Trailer', href: '#trailers' });
    });
    return out.slice(0, 12);
  }, [q]);

  const iconFor = (t: Result['type']) =>
    t === 'Movie' ? Film : t === 'Character' || t === 'Actor' ? User : t === 'Trailer' ? Play : Newspaper;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[130] grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg glow-doom transition hover:scale-105"
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-start justify-center bg-background/70 px-4 pt-24 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="glass-strong w-full max-w-xl overflow-hidden rounded-2xl border border-border"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search movies, characters, actors, news, trailers..."
                  className="border-0 bg-transparent px-0 focus-visible:ring-0"
                />
                <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[50vh] overflow-y-auto p-2">
                {q.trim() === '' ? (
                  <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                    Start typing to search across the entire multiverse.
                  </p>
                ) : results.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-muted-foreground">No results for "{q}".</p>
                ) : (
                  results.map((r) => {
                    const Icon = iconFor(r.type);
                    return (
                      <a
                        key={r.id}
                        href={r.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-md bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{r.label}</span>
                          <span className="block truncate text-xs text-muted-foreground">{r.sub}</span>
                        </span>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                          {r.type}
                        </span>
                      </a>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
