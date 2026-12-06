import type { CSSProperties } from 'react';
import { assetUrl } from '../../data/assets';
import { getArtifact } from '../../lib/artifacts';
import { Paragraphs } from '../../lib/text';
import { voiceClass } from '../../lib/voices';
import { Toggleable } from '../ui/Toggleable';
import { CardCoverDrawing, CardInsideDrawing, CrayonHouse } from './drawings';
import { Tape } from './Tape';

/** Elias's sealed introduction. Opening it lifts the letter out of the envelope. */
export function SealedEnvelope({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <Toggleable label={`Open the envelope: ${artifact.title}`} className="envw" style={style}>
      {() => (
        <>
          <div className="env">
            <div className="back" />
            <div className="pocket" />
            <div className="flap" />
            <img className="seal" src={assetUrl('wax-seal')} alt="" />
            <span className="lbl">To whom it may concern</span>
          </div>
          <div className="letter txt handwriting-elias" style={{ fontSize: 17.5, lineHeight: 1.36 }}>
            <Paragraphs text={artifact.text ?? ''} />
          </div>
          <p className="hint">open the envelope</p>
        </>
      )}
    </Toggleable>
  );
}

/** June's folded card. The cover swings open on its fold and stays visible. */
export function GreetingCard({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <Toggleable label={`Open the card: ${artifact.title}`} className="kc2" style={style}>
      {() => (
        <>
          <div className={`inr txt ${voiceClass(artifact.voice)}`}>
            <span className="crease" />
            <Paragraphs text={artifact.back ?? ''} />
          </div>
          <div className="cov3">
            <div className="cf" role="img" aria-label={artifact.alt}>
              <CardCoverDrawing />
              <span className="hint">open the card</span>
            </div>
            <div className="cb" aria-hidden="true">
              <CardInsideDrawing />
            </div>
          </div>
        </>
      )}
    </Toggleable>
  );
}

function DrawingSheets({ width, promise, signature, labelled }: { width: number; promise: string; signature: string; labelled?: string }) {
  return (
    <>
      <div className="top cdraw" {...(labelled ? { role: 'img', 'aria-label': labelled } : {})}>
        <CrayonHouse width={width} />
      </div>
      <div className="bot cdraw">
        <span className="crease" />
        <p className="promise">{promise}</p>
        <p className="sig">{signature}</p>
      </div>
    </>
  );
}

/** The childhood drawing, folded in half. Unfolding it reveals the promise. */
export function UnfoldingDrawing({ style, width }: { style: CSSProperties; width: number }) {
  const artifact = getArtifact('drawing');
  return (
    <Toggleable label={`Unfold: ${artifact.title}`} className="draw" style={{ ...style, width }}>
      {() => (
        <>
          <DrawingSheets width={width} promise={artifact.text ?? ''} signature={artifact.caption ?? ''} labelled={artifact.alt} />
          <p className="hint" style={{ position: 'absolute', left: 0, right: 0, top: 'calc(100% - 2px)' }}>unfold the drawing</p>
        </>
      )}
    </Toggleable>
  );
}

/** The same drawing, already open (Afterword and the ending). */
export function OpenDrawing({ style, width, className = '' }: { style: CSSProperties; width: number; className?: string }) {
  const artifact = getArtifact('drawing');
  return (
    <div className={`draw on ${className}`} role="img" aria-label={`${artifact.alt}. Written underneath: ${artifact.text} ${artifact.caption}`} style={{ ...style, width }}>
      <DrawingSheets width={width} promise={artifact.text ?? ''} signature={artifact.caption ?? ''} />
    </div>
  );
}

/** A small copy of the drawing pinned beside the Lantern House opening photograph. */
export function DrawingKeepsake({ style, caption }: { style: CSSProperties; caption: string }) {
  return (
    <div style={style}>
      <Tape variant="c1" />
      <div className="draw on">
        <div className="top cdraw">
          <CrayonHouse width={172} />
        </div>
      </div>
      <p className="handwriting-elias" style={{ margin: '8px 0 0', fontSize: 15, lineHeight: 1.25, transform: 'rotate(-6deg)' }}>{caption}</p>
    </div>
  );
}
