import type { ReactNode, TouchEvent } from 'react';
import { useRef } from 'react';
import type { Mood } from '../../types/narrative';

interface SceneProps {
  mood: Mood;
  onSwipe: (direction: 1 | -1) => void;
  children: ReactNode;
}

/** The archivist's desk at night: room, book, the dim light that cools as the story darkens. */
export function Scene({ mood, onSwipe, children }: SceneProps) {
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > 60) onSwipe(distance < 0 ? 1 : -1);
  };
  return (
    <main className="stage">
      <div className="scene" data-mood={mood} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="roomimg" />
        <div className="book" />
        {children}
        <div className="tint" />
        <div className="dark" />
        <div className="warm" />
        <div className="grain" />
      </div>
    </main>
  );
}
