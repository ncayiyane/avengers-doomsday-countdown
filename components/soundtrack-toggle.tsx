'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '@/contexts/sound-context';

export function SoundtrackToggle() {
  const { soundEnabled, toggleSound } = useSound();

  return (
    <button
      onClick={toggleSound}
      className="fixed bottom-6 left-6 z-[130] flex items-center gap-2 rounded-full glass px-4 py-2.5 text-xs font-medium transition hover:scale-105"
      aria-label="Toggle soundtrack"
    >
      {soundEnabled ? <Volume2 className="h-4 w-4 text-primary" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
      <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
}
