'use client';

import { useEffect, useState } from 'react';
import { Newspaper } from 'lucide-react';
import { news } from '@/lib/data';

export function NewsTicker() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = [...news, ...news];

  return (
    <div className="sticky top-0 z-[120] flex items-center gap-3 border-b border-border/60 bg-background/80 px-3 py-1.5 backdrop-blur-md">
      <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
        <Newspaper className="h-3 w-3" />
        Live
      </div>
      <div className="relative flex-1 overflow-hidden">
        <div className={`flex w-max animate-ticker gap-8 ${mounted ? '' : 'opacity-0'}`}>
          {items.map((n, i) => (
            <span key={`${n.id}-${i}`} className="whitespace-nowrap text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{n.headline}</span>
              <span className="ml-2 text-primary">· {n.source}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
