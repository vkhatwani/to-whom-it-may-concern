import { useCallback, useEffect, useRef, useState } from 'react';

const TRACK = `${import.meta.env.BASE_URL}audio/alex-morgan-mysterious-fog-curious-discovery-575877.mp3`;
const VOLUME = 0.15;
const FADE_MS = 3000;

/** A quiet looping bed under the whole scrapbook. Browsers need a gesture first, so call `start` from a click. */
export function useAmbientMusic() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const fade = useRef(0);
  const [muted, setMuted] = useState(false);

  const fadeTo = useCallback((target: number, ms: number) => {
    const el = audio.current;
    if (!el) return;
    cancelAnimationFrame(fade.current);
    const from = el.volume;
    const began = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - began) / ms);
      el.volume = from + (target - from) * t;
      if (t < 1) fade.current = requestAnimationFrame(step);
      else if (target === 0) el.pause();
    };
    fade.current = requestAnimationFrame(step);
  }, []);

  const element = useCallback(() => {
    if (!audio.current) {
      audio.current = new Audio(TRACK);
      audio.current.loop = true;
      audio.current.volume = 0;
    }
    return audio.current;
  }, []);

  const start = useCallback(() => {
    if (muted) return;
    const el = element();
    if (!el.paused) return;
    el.play().then(() => fadeTo(VOLUME, FADE_MS)).catch(() => {});
  }, [muted, element, fadeTo]);

  const toggleMute = useCallback(() => {
    if (muted) {
      setMuted(false);
      element().play().then(() => fadeTo(VOLUME, 800)).catch(() => {});
    } else {
      setMuted(true);
      fadeTo(0, 400);
    }
  }, [muted, element, fadeTo]);

  useEffect(
    () => () => {
      cancelAnimationFrame(fade.current);
      audio.current?.pause();
    },
    [],
  );

  return { muted, start, toggleMute };
}
