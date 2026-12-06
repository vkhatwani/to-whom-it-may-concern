import type { ReactNode } from 'react';
import { createRandom } from './random';
import { inline, jitterStyle } from './markup';

function withBreaks(text: string): ReactNode[] {
  return text.split('\n').flatMap((line, index) => (index === 0 ? inline(line) : [<br key={`br${index}`} />, ...inline(line)]));
}

/** Blank lines separate paragraphs; single newlines become line breaks. */
export function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n/).map((paragraph, index) => (
        <p key={index}>{withBreaks(paragraph)}</p>
      ))}
    </>
  );
}

/** One paragraph per line; empty lines become small gaps. Used for diary entries. */
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, index) => (line ? <p key={index}>{inline(line)}</p> : <p key={index} className="gap" />))}
    </>
  );
}

/** Diary lines that wander: slightly for a child, increasingly as Elias unravels. */
export function ShakyLines({ text, level }: { text: string; level: number }) {
  const random = createRandom(7 + level * 13 + text.length);
  return (
    <>
      {text.split('\n').map((line, index) =>
        line ? (
          <p key={index} style={jitterStyle(random, level)}>
            {inline(line)}
          </p>
        ) : (
          <p key={index} className="gap" />
        ),
      )}
    </>
  );
}
