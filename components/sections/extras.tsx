'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Star, Film } from 'lucide-react';
import { quotes, trivia, characters, watchOrder } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

function pickDaily<T>(arr: T[]): T {
  const day = Math.floor(Date.now() / 86400000);
  return arr[day % arr.length];
}

export function Extras() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [triviaIdx, setTriviaIdx] = useState(0);

  const characterOfDay = useMemo(() => pickDaily(characters), []);
  const movieOfDay = useMemo(() => pickDaily(watchOrder), []);

  useEffect(() => {
    setQuoteIdx(Math.floor(Math.random() * quotes.length));
    setTriviaIdx(Math.floor(Math.random() * trivia.length));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Daily" title="Marvel Daily" subtitle="A fresh quote, trivia, character and movie every day." />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <Quote className="h-6 w-6 text-primary" />
          <blockquote className="mt-3 font-display text-lg font-medium leading-relaxed">
            "{quotes[quoteIdx].text}"
          </blockquote>
          <p className="mt-2 text-sm text-muted-foreground">— {quotes[quoteIdx].author}</p>
          <button onClick={() => setQuoteIdx((i) => (i + 1) % quotes.length)} className="mt-4 text-xs font-medium text-primary hover:underline">
            Next quote
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <Sparkles className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm leading-relaxed text-foreground">{trivia[triviaIdx]}</p>
          <button onClick={() => setTriviaIdx((i) => (i + 1) % trivia.length)} className="mt-4 text-xs font-medium text-accent hover:underline">
            New trivia
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass flex gap-4 rounded-2xl p-6"
        >
          <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-xl">
            <img src={characterOfDay.photo} alt={characterOfDay.alias} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-primary"><Star className="h-3 w-3" /> Character of the Day</span>
            <h3 className="mt-1 font-display text-base font-bold">{characterOfDay.alias}</h3>
            <p className="text-xs text-primary">{characterOfDay.name}</p>
            <p className="mt-1.5 line-clamp-3 text-xs text-muted-foreground">{characterOfDay.bio}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass flex gap-4 rounded-2xl p-6"
        >
          <div className="relative aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-xl">
            <img src={movieOfDay.poster} alt={movieOfDay.title} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-accent"><Film className="h-3 w-3" /> Movie of the Day</span>
            <h3 className="mt-1 font-display text-base font-bold">{movieOfDay.title}</h3>
            <p className="text-xs text-muted-foreground">{movieOfDay.year} · {movieOfDay.runtime} · ⭐ {movieOfDay.imdb}</p>
            <p className="mt-1.5 line-clamp-3 text-xs text-muted-foreground">{movieOfDay.synopsis}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
