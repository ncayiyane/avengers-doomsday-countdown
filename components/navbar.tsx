'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Trailers', href: '#trailers' },
  { label: 'News', href: '#news' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Cast', href: '#cast' },
  { label: 'Watch Order', href: '#watch' },
  { label: 'Doom', href: '#doom' },
  { label: 'Multiverse', href: '#multiverse' },
  { label: 'Characters', href: '#characters' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-[34px] z-[110] transition-all duration-300',
        'bg-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="#home" className="group flex items-center gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Marvel_Logo.svg/3840px-Marvel_Logo.svg.png"
            alt="Doomsday"
            className="h-8 w-24 ring-1 ring-primary/40 mix-blend-multiply"
          />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={cn('block h-0.5 w-5 bg-foreground transition', open && 'translate-y-2 rotate-45')} />
              <span className={cn('block h-0.5 w-5 bg-foreground transition', open && 'opacity-0')} />
              <span className={cn('block h-0.5 w-5 bg-foreground transition', open && '-translate-y-2 -rotate-45')} />
            </div>
          </Button>
        </div>
      </nav>

      {open && (
        <div className="glass-strong border-t border-border/60 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
