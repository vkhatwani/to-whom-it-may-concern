import type { CSSProperties, ReactNode } from 'react';

/** Renders inline markup: ~~crossed out~~ and **pressed hard**. */
export function inline(text: string): ReactNode[] {
  const parts = text.split(/(~~.+?~~|\*\*.+?\*\*)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith('~~')) return <s key={index}>{part.slice(2, -2)}</s>;
    if (part.startsWith('**')) return <b key={index}>{part.slice(2, -2)}</b>;
    return part;
  });
}

/** Line-by-line tilt and drift, stronger at higher levels. */
export function jitterStyle(random: () => number, level: number): CSSProperties {
  const rotate = ((random() - 0.5) * level * 1.3).toFixed(2);
  const shift = ((random() - 0.5) * level * 5).toFixed(1);
  return { '--r': `${rotate}deg`, '--x': `${shift}px` } as CSSProperties;
}

