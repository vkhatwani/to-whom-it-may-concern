import type { CSSProperties } from 'react';
import { assetUrl } from '../../data/assets';
import { getArtifact } from '../../lib/artifacts';
import { Paragraphs } from '../../lib/text';
import { voiceClass } from '../../lib/voices';
import { Toggleable } from '../ui/Toggleable';
import { HouseDoodle, MonsterDoodle } from './drawings';
import { Tape, type TapeVariant } from './Tape';

interface PhotoProps {
  id: string;
  style: CSSProperties;
  tape?: TapeVariant;
}

/** A mounted photograph with a handwritten caption. */
export function Photograph({ id, style, tape }: PhotoProps) {
  const artifact = getArtifact(id);
  return (
    <figure className="photo" style={{ margin: 0, ...style }}>
      {tape !== undefined && <Tape variant={tape} />}
      <img src={assetUrl(artifact.asset ?? '')} alt={artifact.alt ?? ''} />
      {artifact.caption && <figcaption className={`cap ${artifact.voice === 'archive' ? 'typewriter-document' : ''}`}>{artifact.caption}</figcaption>}
    </figure>
  );
}

interface FlipPhotographProps extends PhotoProps {
  hint?: string;
  backFontSize?: number;
}

/** A photograph the reader can turn over to read what was written on the back. */
export function FlipPhotograph({ id, style, tape, hint = 'turn it over', backFontSize = 22 }: FlipPhotographProps) {
  const artifact = getArtifact(id);
  return (
    <Toggleable label={`Turn over: ${artifact.title}`} style={style}>
      {(open) => (
        <>
          <div className={`flip${open ? ' on' : ''}`}>
            <div className="in">
              <figure className="fr photo" style={{ margin: 0 }}>
                {tape !== undefined && <Tape variant={tape} />}
                <img src={assetUrl(artifact.asset ?? '')} alt={artifact.alt ?? ''} />
                <figcaption className="cap">{artifact.caption}</figcaption>
              </figure>
              <div className={`bk txt ${voiceClass(artifact.backVoice ?? artifact.voice)}`} style={{ fontSize: backFontSize, lineHeight: 1.2 }}>
                <Paragraphs text={artifact.back ?? ''} />
              </div>
            </div>
          </div>
          <p className="hint" style={{ textAlign: 'center' }}>{hint}</p>
        </>
      )}
    </Toggleable>
  );
}

/** A childhood portrait whose back holds a personal memory and a small doodle. */
export function FlipPortrait({ id, style, tape, backFontSize = 14 }: FlipPhotographProps) {
  const artifact = getArtifact(id);
  return (
    <Toggleable label={`Turn over: ${artifact.title}`} style={style}>
      {(open) => (
        <>
          <div className={`flip por${open ? ' on' : ''}`}>
            <div className="in">
              <div className="fr">
                {tape !== undefined && <Tape variant={tape} />}
                <img src={assetUrl(artifact.asset ?? '')} alt={artifact.alt ?? ''} />
              </div>
              <div className={`bk txt ${voiceClass(artifact.voice)}`} style={{ fontSize: backFontSize, lineHeight: 1.22 }}>
                <Paragraphs text={artifact.back ?? ''} />
                {artifact.doodle === 'house' && <HouseDoodle />}
                {artifact.doodle === 'monster' && <MonsterDoodle />}
              </div>
            </div>
          </div>
          <p className="cap" style={{ padding: '4px 0 0' }}>{artifact.caption}</p>
          <p className="hint" style={{ textAlign: 'center', margin: 0 }}>turn it over</p>
        </>
      )}
    </Toggleable>
  );
}

interface FlipLetterProps {
  id: string;
  style: CSSProperties;
  frontFontSize?: number;
  backFontSize?: number;
}

/** A loose letter with a reply written on its back. */
export function FlipLetter({ id, style, frontFontSize = 15, backFontSize = 18 }: FlipLetterProps) {
  const artifact = getArtifact(id);
  return (
    <Toggleable label={`Turn over: ${artifact.title}`} style={style}>
      {(open) => (
        <>
          <div className={`flip${open ? ' on' : ''}`}>
            <div className="in">
              <div className={`fr sheet txt ${voiceClass(artifact.voice)}`} style={{ fontSize: frontFontSize, lineHeight: 1.32, padding: '16px 20px', background: 'var(--noise),#fbf6ec' }}>
                <Paragraphs text={artifact.text ?? ''} />
              </div>
              <div className={`bk txt ${voiceClass(artifact.backVoice)}`} style={{ fontSize: backFontSize, lineHeight: 1.35, textAlign: 'left', placeContent: 'center start', padding: '20px 26px' }}>
                <Paragraphs text={artifact.back ?? ''} />
              </div>
            </div>
          </div>
          <p className="hint" style={{ textAlign: 'center' }}>something is written on the back</p>
        </>
      )}
    </Toggleable>
  );
}
