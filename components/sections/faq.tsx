'use client';

import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SectionHeading } from '@/components/section-heading';
import { faq, confirmedDetails } from '@/lib/data';
import { useCountdown } from '@/hooks/use-countdown';
import { RELEASE_DATE } from '@/lib/data';
import { cn } from '@/lib/utils';

function ConfirmedGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {confirmedDetails.map((d, i) => {
        const Icon = (LucideIcons as any)[d.icon] ?? LucideIcons.Circle;
        return (
          <motion.div
            key={d.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass rounded-xl p-4"
          >
            <Icon className="h-5 w-5 text-primary" />
            <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {d.label}
            </p>
            <p className="mt-0.5 text-sm font-semibold leading-snug">{d.value}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

function DynamicCountText() {
  const t = useCountdown(RELEASE_DATE);
  const totalDays = t.months * 30 + t.days;
  const weeks = Math.floor(totalDays / 7);

  if (t.total <= 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Avengers: Doomsday is <span className="font-bold text-primary">now in theaters</span>.
      </p>
    );
  }

  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      There are exactly{' '}
      <span className="font-bold text-foreground">{totalDays} days</span> until Avengers: Doomsday
      releases in theaters. That is{' '}
      <span className="font-bold text-foreground">{weeks} weeks</span>, or approximately{' '}
      <span className="font-bold text-foreground">{t.months} months</span> from today. The film
      premieres on{' '}
      <span className="font-bold text-primary">December 18, 2026</span>.
    </p>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="section-anchor mx-auto max-w-4xl px-4 py-20">
      <SectionHeading
        eyebrow="Everything You Need To Know"
        title="Avengers: Doomsday FAQ"
        subtitle="Confirmed facts, answered questions, and what to watch for."
      />

      {/* Dynamic how-many-days block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-strong mt-10 rounded-2xl border border-primary/20 p-6"
      >
        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-primary">
          How Many Days Until Avengers: Doomsday?
        </h3>
        <div className="mt-3">
          <DynamicCountText />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          This countdown updates in real time and is synced to December 18, 2026 (US theatrical).
        </p>
      </motion.div>

      {/* Confirmed details grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8"
      >
        <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Confirmed Details
        </h3>
        <ConfirmedGrid />
      </motion.div>

      {/* What to watch signals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass mt-8 rounded-2xl p-6"
      >
        <h3 className="font-display text-sm font-bold uppercase tracking-[0.3em]">
          What to Watch Before Release
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          The biggest signals to watch are official footage, updated cast listings, Doctor Doom story
          details, Fantastic Four connections, X-Men crossover clues, and any reference to{' '}
          <span className="font-semibold text-foreground">incursions</span> or{' '}
          <span className="font-semibold text-foreground">Battleworld</span>. As those details become
          public they will be separated into confirmed facts, reported details and theory here.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            'Official Footage',
            'Doctor Doom Story',
            'Fantastic Four Connection',
            'X-Men Crossover',
            'Incursions',
            'Battleworld',
            'Cast Updates',
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* FAQ accordion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8"
      >
        <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Frequently Asked Questions
        </h3>
        <Accordion type="single" collapsible className="space-y-2">
          {faq.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className={cn('glass overflow-hidden rounded-xl border-0 px-5')}
            >
              <AccordionTrigger className="py-4 text-left text-sm font-semibold hover:text-primary hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>

      {/* Sourced articles note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 text-center text-xs text-muted-foreground"
      >
        All confirmed details sourced from official Marvel announcements.{' '}
        <a
          href="https://avengerscountdown.com/articles"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary hover:underline"
        >
          Read sourced articles at avengerscountdown.com
        </a>
      </motion.p>
    </section>
  );
}
