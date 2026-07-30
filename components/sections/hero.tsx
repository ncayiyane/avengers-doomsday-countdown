'use client';

import { motion } from 'framer-motion';
import { Play, Newspaper, Film, Users, Clock } from 'lucide-react';
import { Particles } from '@/components/particles';
import { useCountdown } from '@/hooks/use-countdown';
import { RELEASE_DATE } from '@/lib/data';
import { useSound } from '@/contexts/sound-context';

function Unit({ value, label }: { value: number; label: string }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="glass relative grid h-16 w-16 place-items-center overflow-hidden rounded-xl sm:h-20 sm:w-20">
        <motion.span
          key={v}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-display text-2xl font-bold tabular-nums text-primary sm:text-3xl"
        >
          {v}
        </motion.span>
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-primary/30" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
      <span className="mt-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:text-xs">
        {label}
      </span>
    </div>
  );
}

const buttons = [
  { label: 'Watch Trailer', href: '#trailers', icon: Play, primary: true },
  { label: 'Latest News', href: '#news', icon: Newspaper },
  { label: 'Watch Order', href: '#watch', icon: Film },
  { label: 'Cast', href: '#cast', icon: Users },
  { label: 'Timeline', href: '#timeline', icon: Clock },
];

export function Hero() {
  const { soundEnabled } = useSound();
  const t = useCountdown(RELEASE_DATE, soundEnabled);
  const released = t.total <= 0;

  return (
    <section
      id="home"
      className="section-anchor relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-16"
    >
      {/* Background: deep black with subtle green top radial */}
      <div className="absolute inset-0 -z-10 bg-background" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_50%_at_50%_0%,hsl(142_76%_42%/0.14),transparent_65%)]" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-56 w-[70vw] -translate-x-1/2 rounded-full bg-primary/6 blur-3xl" />

      <Particles count={45} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 animate-lightning" style={{ background: 'rgba(80,255,120,0.02)' }} />

      {/* ── LOGO — mix-blend-mode:screen removes the black background ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="relative w-full max-w-2xl"
      >
        {/* Green under-glow so the logo feels lit */}
        <div className="absolute -bottom-6 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-primary/20 blur-2xl" />

        <img
          src="/Avengers_DoomsDay_Wallpaper.webp"
          alt="Avengers: Doomsday"
          loading="eager"
          className="relative w-full select-none"
          style={{
            mixBlendMode: 'screen',      /* black pixels vanish, logo floats */
            imageRendering: 'crisp-edges',
          }}
        />
      </motion.div>

      {/* ── Accent lines ── */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="-mt-2 flex flex-col items-center gap-1"
      >
        <div className="h-px w-72 bg-gradient-to-r from-transparent via-primary to-transparent sm:w-96" />
        <div className="h-px w-48 bg-gradient-to-r from-transparent via-primary/50 to-transparent sm:w-64" />
      </motion.div>

      {/* Release date */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-3 font-display text-sm uppercase tracking-[0.35em] text-muted-foreground sm:text-base"
      >
        Coming December 18, 2026
      </motion.p>

      {/* ── Countdown ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-8"
      >
        {released ? (
          <p className="font-display text-2xl font-bold text-primary text-glow-doom">Now in Theaters</p>
        ) : (
          <div className="flex items-end justify-center gap-3 sm:gap-5">
            <Unit value={t.months} label="Months" />
            <Unit value={t.days} label="Days" />
            <Unit value={t.hours} label="Hours" />
            <Unit value={t.minutes} label="Minutes" />
            <Unit value={t.seconds} label="Seconds" />
          </div>
        )}
      </motion.div>

      {/* ── CTA buttons ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        {buttons.map((b) => {
          const Icon = b.icon;
          return (
            <a
              key={b.label}
              href={b.href}
              className={
                b.primary
                  ? 'inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-lg glow-doom transition hover:scale-105 hover:brightness-110'
                  : 'inline-flex items-center gap-2 rounded-full glass border border-primary/20 px-5 py-2.5 text-sm font-medium text-muted-foreground transition hover:border-primary/50 hover:scale-105 hover:text-foreground'
              }
            >
              <Icon className="h-4 w-4" />
              {b.label}
            </a>
          );
        })}
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-primary/50"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="h-8 w-5 rounded-full border-2 border-current p-1">
          <div className="h-2 w-full rounded-full bg-current" />
        </div>
      </motion.div>
    </section>
  );
}
