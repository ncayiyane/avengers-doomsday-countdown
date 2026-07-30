'use client';

import { useEffect, useState, useRef } from 'react';

export type TimeLeft = {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};

function compute(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  const totalSec = Math.floor(diff / 1000);
  const months = Math.floor(totalSec / (30 * 24 * 3600));
  const days = Math.floor((totalSec % (30 * 24 * 3600)) / (24 * 3600));
  const hours = Math.floor((totalSec % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { months, days, hours, minutes, seconds, total: diff };
}

function playTickSound() {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Create a sharp tick sound like a clock
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.05);
    
    // Make it loud
    gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
    
    // Clean up
    setTimeout(() => {
      audioContext.close();
    }, 100);
  } catch (error) {
    console.error('Error playing tick sound:', error);
  }
}

export function useCountdown(targetIso: string, soundEnabled: boolean = false) {
  const target = new Date(targetIso).getTime();
  const [time, setTime] = useState<TimeLeft>(() => compute(target));
  const previousSeconds = useRef(time.seconds);

  useEffect(() => {
    const id = setInterval(() => {
      const newTime = compute(target);
      setTime(newTime);
      
      // Play tick sound when seconds change and sound is enabled
      if (soundEnabled && newTime.seconds !== previousSeconds.current && newTime.total > 0) {
        playTickSound();
        previousSeconds.current = newTime.seconds;
      }
    }, 1000);
    
    return () => clearInterval(id);
  }, [target, soundEnabled]);

  return time;
}
