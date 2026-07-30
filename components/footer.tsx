'use client';

import { Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-10">
      <div className="mx-auto max-w-7xl text-center">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Avengers: Doomsday Countdown
        </p>
        <p className="mx-auto mt-3 max-w-md text-xs text-muted-foreground">
          A fan-made experience celebrating the upcoming film. Not affiliated with Marvel, Disney, or their partners.
          All character names and marks belong to their respective owners.
        </p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          By Aphiwe Andrew Ncama
        </p>
      </div>
    </footer>
  );
}
