import type { CSSProperties } from 'react';
import { assetUrl } from '../../data/assets';
import { getArtifact } from '../../lib/artifacts';
import { Paragraphs } from '../../lib/text';

/** A newspaper clipping with dateline, headline and body. */
export function NewspaperClipping({ id, style, fontSize = 14 }: { id: string; style: CSSProperties; fontSize?: number }) {
  const artifact = getArtifact(id);
  return (
    <article className="news" style={style}>
      <p className="dl">{artifact.date}</p>
      <h4 className="hd">{artifact.caption}</h4>
      <div className="bd txt" style={{ fontSize }}>
        <Paragraphs text={artifact.text ?? ''} />
      </div>
      {artifact.byline && <p className="byline">{artifact.byline}</p>}
    </article>
  );
}

/** A front page cut out along torn edges, with masthead and two columns. */
export function FrontPageClipping({ id, style }: { id: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  return (
    <article className="clipping" style={style}>
      <p className="mh">{artifact.date}</p>
      <p className="ed">
        <span>BRIAR GLEN</span>
        <span>FRONT PAGE</span>
      </p>
      <h4 className="hd2">{artifact.caption}</h4>
      <p className="by2">{artifact.byline}</p>
      <div className="cols">
        <Paragraphs text={artifact.text ?? ''} />
      </div>
    </article>
  );
}

function PoliceTapeOverlay() {
  return (
    <svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <g transform="rotate(-14 100 60)">
        <rect x={-30} y={62} width={260} height={15} fill="#f2cf2a" />
        <text x={-26} y={73} fontFamily="Arial,sans-serif" fontWeight={700} fontSize={9} fill="#111" letterSpacing={1}>
          POLICE LINE DO NOT CROSS &#8226; POLICE LINE DO NOT CROSS
        </text>
      </g>
    </svg>
  );
}

/** The conviction report, with a news photograph of Lantern House behind police tape. */
export function ClippingWithPhotograph({ id, photographId, style }: { id: string; photographId: string; style: CSSProperties }) {
  const artifact = getArtifact(id);
  const photograph = getArtifact(photographId);
  return (
    <article className="news" style={{ ...style, display: 'grid', gridTemplateColumns: '200px minmax(0,1fr)', gap: 14, alignItems: 'start' }}>
      <figure style={{ margin: 0 }}>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={assetUrl(photograph.asset ?? '')} alt={photograph.alt ?? ''} style={{ display: 'block', width: '100%', filter: 'grayscale(1) contrast(1.15) brightness(.9)' }} />
          <PoliceTapeOverlay />
        </div>
        <figcaption style={{ font: 'italic 11px/1.3 var(--news)', marginTop: 4 }}>{photograph.caption}</figcaption>
      </figure>
      <div>
        <p className="dl">{artifact.date}</p>
        <h4 className="hd" style={{ fontSize: 21 }}>{artifact.caption}</h4>
        <div className="bd txt" style={{ fontSize: 13.5 }}>
          <Paragraphs text={artifact.text ?? ''} />
        </div>
      </div>
    </article>
  );
}
