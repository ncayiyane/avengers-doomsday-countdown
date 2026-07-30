'use client';

import { motion } from 'framer-motion';
import { Brain, Zap, Shield, Crown, BookOpen, Skull } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';

const stats = [
  { icon: Crown, label: 'Ruler of', value: 'Latveria' },
  { icon: Brain, label: 'Intellect', value: 'Genius+' },
  { icon: Zap, label: 'Mastery', value: 'Sorcery' },
  { icon: Shield, label: 'Armor', value: 'Class 10' },
];

const dossier = [
  { icon: BookOpen, title: 'Origin', text: 'Born in Latveria, Victor Von Doom lost his mother to the demon Mephisto and dedicated his life to blending science and sorcery to reclaim her — and the world.' },
  { icon: Zap, title: 'Powers', text: 'A master of both advanced technology and the mystic arts, Doom wields energy projection, telekinesis, mind transfer, and dimensional travel.' },
  { icon: Shield, title: 'Armor', text: 'His iconic armored suit rivals Iron Man\'s, augmented with mystical enchantments and a force-field generator that makes him nearly invulnerable.' },
  { icon: Skull, title: 'Why He\'s Dangerous', text: 'Doom believes only he can save the multiverse. His absolute conviction, combined with unmatched intellect and magic, makes him an existential threat to every reality.' },
];

export function DoctorDoom() {
  return (
    <section id="doom" className="section-anchor relative mx-auto max-w-7xl overflow-hidden px-4 py-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--doom)/0.15),transparent_60%)]" />
      <SectionHeading eyebrow="Dossier" title="Doctor Doom" subtitle="The monarch, the sorcerer, the threat." />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-2xl p-6"
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS37CdxCK6pJNcu6879I5bsLpcIlsVTxb162YRMRKxeS0t8HHOJHRJ91gKd&s=10"
              alt="Doctor Doom"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="glass-strong rounded-xl p-3 text-center">
                  <Icon className="mx-auto h-5 w-5 text-primary" />
                  <p className="mt-1.5 text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
                  <p className="font-display text-sm font-bold">{s.value}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="space-y-4">
          {dossier.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-wide">{d.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d.text}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl border-l-2 border-primary p-5"
          >
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">Connection to the Fantastic Four</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Doom's oldest rivalry is with Reed Richards. Their enmity spans decades of comics and now the MCU — Doom blames Reed for a college experiment that scarred his face, and the two represent opposing ideals of intellect and humility.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
