'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, BellOff, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { characters } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';

const FAV_KEY = 'doomsday:favs';
const NOTIF_KEY = 'doomsday:notifs';

export function FanFeatures() {
  const [favs, setFavs] = useState<string[]>([]);
  const [notif, setNotif] = useState(false);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem(FAV_KEY) ?? '[]'));
      setNotif(localStorage.getItem(NOTIF_KEY) === 'true');
    } catch {
      setFavs([]);
    }
  }, []);

  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
      return next;
    });
  };

  const toggleNotif = async () => {
    if (!notif && 'Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') {
        toast.error('Notifications were not allowed.');
        return;
      }
    }
    const next = !notif;
    setNotif(next);
    localStorage.setItem(NOTIF_KEY, String(next));
    toast.success(next ? 'You\'ll be notified about new trailers, cast, and release.' : 'Notifications turned off.');
    if (next && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('Avengers: Doomsday', { body: 'You\'re subscribed to release alerts.' });
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading eyebrow="Fan Zone" title="Make It Yours" subtitle="Save heroes, track progress, and get notified." />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Favourite Heroes</h3>
            <span className="ml-auto text-xs text-muted-foreground">{favs.length} saved</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {characters.map((c) => {
              const active = favs.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggleFav(c.id)}
                  className={cn(
                    'group relative overflow-hidden rounded-xl border p-2 text-left transition',
                    active ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40',
                  )}
                >
                  <div className="aspect-square overflow-hidden rounded-lg">
                    <img src={c.photo} alt={c.alias} className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
                  </div>
                  <p className="mt-1.5 truncate text-xs font-medium">{c.alias}</p>
                  <Heart className={cn('absolute right-2 top-2 h-4 w-4 transition', active ? 'fill-primary text-primary' : 'text-foreground/40')} />
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass flex flex-col rounded-2xl p-6"
        >
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-accent" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Release Alerts</h3>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Get a browser notification when a new trailer drops, cast is announced, or the movie releases.
          </p>
          <Button onClick={toggleNotif} variant={notif ? 'default' : 'outline'} className="mt-4 w-full">
            {notif ? <BellOff className="mr-2 h-4 w-4" /> : <Bell className="mr-2 h-4 w-4" />}
            {notif ? 'Turn Off Notifications' : 'Enable Notifications'}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
