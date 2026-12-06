import type { CSSProperties } from 'react';
import { getArtifact } from '../../lib/artifacts';
import { createRandom } from '../../lib/random';
import { inline, jitterStyle } from '../../lib/markup';
import { Lines, Paragraphs, ShakyLines } from '../../lib/text';
import { isChildVoice, voiceClass } from '../../lib/voices';
import { Toggleable } from '../ui/Toggleable';
import { GapToothDrawing, Smiley } from './drawings';

interface WritingProps {
  id: string;
  style: CSSProperties;
  fontSize?: number;
}

/** A diary entry on lined notebook paper. A child's lines wander slightly. */
export function DiaryEntry({ id, style, fontSize, lineHeight }: WritingProps & { lineHeight?: number }) {
  const artifact = getArtifact(id);
  const childhood = isChildVoice(artifact.voice);
  return (
    <div
      className={`lined txt ${voiceClass(artifact.voice)}${childhood ? ' fr-l' : ''}`}
      style={{ ...style, ...(fontSize ? { fontSize } : {}), ...(lineHeight ? ({ '--lh': `${lineHeight}px` } as CSSProperties) : {}) }}
    >
      {artifact.date && <p className="date">{artifact.date}</p>}
      {childhood ? <ShakyLines text={artifact.text ?? ''} level={0.6} /> : <Lines text={artifact.text ?? ''} />}
    </div>
  );
}

/** Elias under pressure: same hand, rougher paper, tilting lines, tighter spacing. */
export function FranticEntry({ id, style, fontSize, lineHeight }: WritingProps & { lineHeight: number }) {
  const artifact = getArtifact(id);
  const level = artifact.level ?? 1;
  return (
    <div
      className={`rough fr-l lv${level} txt ${voiceClass(artifact.voice)}`}
      style={{ padding: '12px 18px 14px 60px', boxShadow: '0 5px 14px rgba(30,18,8,.45)', ...style, fontSize, '--lh': `${lineHeight}px`, lineHeight: `${lineHeight}px` } as CSSProperties}
    >
      {artifact.date && <p className="date" style={jitterStyle(createRandom(3 + level), level)}>{artifact.date}</p>}
      <ShakyLines text={artifact.text ?? ''} level={level} />
      {artifact.caption && <span className="unsent">{artifact.caption}</span>}
    </div>
  );
}

/** A short handwritten note in the margin. */
export function Annotation({ id, style, fontSize = 16 }: WritingProps) {
  const artifact = getArtifact(id);
  const paragraphs = (artifact.text ?? '').split(/\n\n/);
  return (
    <p className={`txt ${voiceClass(artifact.voice)}`} style={{ ...style, margin: 0, fontSize, lineHeight: 1.25 }}>
      {paragraphs.map((paragraph, index) => (
        <span key={index}>
          {index > 0 && <br />}
          {inline(paragraph)}
        </span>
      ))}
    </p>
  );
}

/** A plain sheet of paper (or a cool grey record card with `paper="rec"`). */
export function WrittenSheet({ id, style, fontSize, paper = 'sheet' }: WritingProps & { paper?: 'sheet' | 'rec' }) {
  const artifact = getArtifact(id);
  return (
    <div className={`${paper} txt ${voiceClass(artifact.voice)}`} style={{ ...style, ...(fontSize ? { fontSize } : {}) }}>
      <Paragraphs text={artifact.text ?? ''} />
    </div>
  );
}

interface FoldedLetterProps extends WritingProps {
  heading: string;
  hint: string;
  /** Extra paper classes, e.g. "rough frantic lv2" for Elias's unsent draft. */
  paper?: string;
}

/** A folded letter: only the salutation shows until the reader unfolds it. */
export function FoldedLetter({ id, style, heading, hint, fontSize = 22, paper = 'sheet' }: FoldedLetterProps) {
  const artifact = getArtifact(id);
  const text = artifact.text ?? '';
  const body = text.startsWith(`${heading}\n\n`) ? text.slice(heading.length + 2) : text.startsWith(`${heading}\n`) ? text.slice(heading.length + 1) : text;
  const frantic = paper.includes('frantic');
  const franticStyle = frantic ? ({ padding: '12px 16px 14px 54px', boxShadow: '0 5px 14px rgba(30,18,8,.45)', '--lh': '20px' } as CSSProperties) : {};
  return (
    <Toggleable label={`Unfold: ${artifact.title}`} className={`${paper} fold txt ${voiceClass(artifact.voice)}`} style={{ ...style, ...franticStyle }}>
      {() => (
        <>
          <p className="head">{heading}</p>
          {frantic && artifact.caption && <span className="unsent" style={{ top: 12, bottom: 'auto' }}>{artifact.caption}</span>}
          <p className="hint">{hint}</p>
          <div className={`more ${frantic ? 'fr-l' : ''}`} style={{ fontSize, lineHeight: frantic ? '20px' : 1.3 }}>
            <div style={{ paddingTop: 8 }}>{frantic ? <ShakyLines text={body} level={artifact.level ?? 2} /> : <Paragraphs text={body} />}</div>
          </div>
        </>
      )}
    </Toggleable>
  );
}

/** A sticky note in June's hand. */
export function StickyNote({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <div className={`sticky ${voiceClass(artifact.voice)} txt`} style={style}>
      <Paragraphs text={artifact.text ?? ''} />
    </div>
  );
}

/** The crumpled April 17 page: the most frantic writing in the book. */
export function CrumpledNote({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <div className="crump fr-l txt handwriting-elias frantic lv3" style={{ ...style, fontSize: 15, lineHeight: '20px' }}>
      <p className="date" style={jitterStyle(createRandom(99), 2)}>{artifact.date}</p>
      <ShakyLines text={artifact.text ?? ''} level={3} />
      <p className="loud">{artifact.loud}</p>
      <p className="last">{artifact.last}</p>
    </div>
  );
}

/** Mara's note on coloured scrap paper, with a smiley. */
export function ScrapNote({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  const [first, ...rest] = (artifact.text ?? '').split(/\n\n/);
  return (
    <div className={`scrap txt ${voiceClass(artifact.voice)}`} style={style}>
      <p className="big">{first}</p>
      {rest.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <Smiley />
    </div>
  );
}

/** The street newspaper Mara made as a child. */
export function ChildNewspaper({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <div className={`kidnews ${voiceClass(artifact.voice)}`} style={style} role="img" aria-label={`${artifact.alt}: ${artifact.caption}. ${artifact.text}. ${artifact.byline}`}>
      <p className="mast">{artifact.caption}</p>
      <GapToothDrawing />
      <p className="hl">{artifact.text}</p>
      <p className="by">{artifact.byline}</p>
    </div>
  );
}

/** Mara's reporter's notebook, with the unfinished note at the bottom. */
export function ReporterNotebook({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <div
      className={`sheet nb txt ${voiceClass(artifact.voice)}`}
      style={{
        ...style,
        background: 'var(--noise),repeating-linear-gradient(transparent 0 27px,rgba(80,110,160,.22) 27px 28px),#fbf6ea',
        fontSize: 20,
        lineHeight: '28px',
        padding: '12px 22px 16px',
      }}
    >
      <p className="typewriter-document" style={{ fontSize: 12, margin: '0 0 4px', lineHeight: '20px' }}>
        MARA&rsquo;S NOTEBOOK &middot; {(artifact.date ?? '').toUpperCase()}
      </p>
      <div className="lns">
        {(artifact.text ?? '').split('\n').map((line, index) => (
          <p key={index}>&ndash; {line}</p>
        ))}
      </div>
      <p className="aside">
        {(artifact.note ?? '').split(/\n\n/).map((part, index) => (
          <span key={index}>
            {index > 0 && <br />}
            {part}
          </span>
        ))}
        <span className="q" aria-hidden="true">?</span>
      </p>
    </div>
  );
}
