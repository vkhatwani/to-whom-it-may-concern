import { useEffect, useState } from 'react';
import { useTypewriter } from '../../hooks/useTypewriter';
import type { NarrativePage } from '../../types/narrative';

const VISIBLE_MS = 2100;

/** A brief black card naming the page, typed out, between turns. Click to dismiss. */
export function ChapterCard({ page, onDismiss }: { page: NarrativePage; onDismiss: () => void }) {
  const [shown, setShown] = useState(false);
  const heading = page.title || page.label;
  const typed = useTypewriter(heading, true, 55);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const hide = window.setTimeout(() => setShown(false), VISIBLE_MS);
    const remove = window.setTimeout(onDismiss, VISIBLE_MS + 600);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, [onDismiss]);

  return (
    <div className={`chap${shown ? ' show' : ''}`} aria-hidden="true" onClick={onDismiss}>
      <p>{page.title ? page.label.toUpperCase() : ''}</p>
      <h2>{typed}</h2>
      <span />
    </div>
  );
}
