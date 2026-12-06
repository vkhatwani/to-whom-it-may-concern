import type { CSSProperties, ReactNode } from 'react';
import { assetUrl } from '../../data/assets';
import { getArtifact } from '../../lib/artifacts';
import { Paragraphs } from '../../lib/text';
import { Toggleable } from '../ui/Toggleable';

/** A scanned document image, with its full text available to screen readers. */
export function ImageDocument({ id, style, attachment }: { id: string; style: CSSProperties; attachment?: ReactNode }) {
  const artifact = getArtifact(id);
  return (
    <div style={style}>
      {attachment}
      <img src={assetUrl(artifact.asset ?? '')} alt={artifact.alt ?? ''} style={{ width: '100%', display: 'block', filter: 'drop-shadow(0 6px 9px rgba(30,18,8,.5))' }} />
      <div className="sr">{artifact.text}</div>
    </div>
  );
}

/** A paperclip or binder clip holding a document. */
export function Fastener({ kind, style }: { kind: 'paperclip' | 'binder-clip'; style: CSSProperties }) {
  return <img className="asset" src={assetUrl(kind)} alt="" style={style} />;
}

/** The program report: clicking it lays the reported figures beside the bank records. */
export function ExpandableReport({ id, style }: { id: string; style: CSSProperties }) {
  const report = getArtifact(id);
  const columns = report.columns ?? [];
  return (
    <Toggleable label={`Expand: ${report.title}`} style={style}>
      {() => (
        <>
          <ImageDocument id={id} style={{ position: 'relative', width: 172, transform: 'rotate(3deg)' }} attachment={<Fastener kind="binder-clip" style={{ left: 64, top: -30, width: 44 }} />} />
          <p className="hint">expand the report</p>
          <div className="rec txt typewriter-document more-doc" style={{ position: 'absolute', left: -190, top: 214, width: 566, fontSize: 14 }}>
            <p>{report.text}</p>
            <table className="cmp">
              <thead>
                <tr>
                  {columns.map((column, index) => (
                    <th key={index} style={index ? { textAlign: 'right' } : undefined}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(report.rows ?? []).map(([label, reported, actual]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className="n bad">{reported}</td>
                    <td className="n">{actual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 8 }}>{report.signed}</p>
          </div>
        </>
      )}
    </Toggleable>
  );
}

/** The official case record: folded closed until the reader chooses to unfold it. */
export function CaseRecord({ id, style }: { id: string; style: CSSProperties }) {
  const record = getArtifact(id);
  const fields = record.fields ?? [];
  return (
    <Toggleable label={`Unfold the record: ${record.title}`} className="rec fold rfold txt typewriter-document" style={style}>
      {() => (
        <>
          {record.archival && <span className="arch">{record.archival}</span>}
          <p className="front" style={{ fontSize: 15, letterSpacing: '.06em' }}>{record.heading}</p>
          <p className="front" style={{ fontSize: 13, color: '#4b5258', marginTop: 4 }}>Case file {fields[0]?.[1]}</p>
          <p className="hint" style={{ fontSize: 14, color: '#3a4a5a', marginTop: 10 }}>Unfold the record.</p>
          <div className="more" style={{ fontSize: 15, lineHeight: 1.55 }}>
            <div style={{ paddingTop: 12, borderTop: '1px solid #9aa3a8', marginTop: 10 }}>
              <div className="fields">
                {fields.map(([key, value]) => (
                  <span key={key}>
                    <b>{key.toUpperCase()}</b>
                    {value}
                  </span>
                ))}
              </div>
              <Paragraphs text={record.text ?? ''} />
            </div>
          </div>
        </>
      )}
    </Toggleable>
  );
}

export function PoliceTimeline({ id, style }: { id: string; style: CSSProperties }) {
  const timeline = getArtifact(id);
  return (
    <div className="rec txt typewriter-document" style={style}>
      <p style={{ fontSize: 12, letterSpacing: '.08em', marginBottom: 8 }}>{timeline.text}</p>
      <table className="cmp" style={{ fontSize: 12.5, margin: 0 }}>
        <tbody>
          {(timeline.rows ?? []).map(([time, event]) => (
            <tr key={time}>
              <td style={{ whiteSpace: 'nowrap', verticalAlign: 'top', paddingRight: 8 }}>{time}</td>
              <td>{event}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InterviewTranscript({ id, style }: { id: string; style: CSSProperties }) {
  const transcript = getArtifact(id);
  return (
    <div className="rec txt typewriter-document" style={style}>
      {transcript.archival && <span className="arch">{transcript.archival}</span>}
      <p style={{ fontSize: 12.5, letterSpacing: '.04em', lineHeight: 1.5, marginBottom: 12 }}>
        {(transcript.text ?? '').split('\n').map((line, index) => (
          <span key={index}>
            {index > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '34px minmax(0,1fr)', gap: '6px 6px', fontSize: 13.5, lineHeight: 1.45 }}>
        {(transcript.lines ?? []).map(([speaker, words], index) => (
          <TranscriptLine key={index} speaker={speaker} words={words} />
        ))}
      </div>
    </div>
  );
}

function TranscriptLine({ speaker, words }: { speaker: string; words: string }) {
  return (
    <>
      <b style={{ fontWeight: 400, color: '#5b636a' }}>{speaker}:</b>
      <span>{words}</span>
    </>
  );
}

function ObscuredSceneImage() {
  const markers: [number, number, string][] = [[96, 150, '1'], [150, 186, '2'], [244, 160, '3']];
  return (
    <svg viewBox="0 0 300 200" aria-hidden="true" style={{ display: 'block', width: '100%' }}>
      <defs>
        <filter id="obscure">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id="stairwell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4f55" />
          <stop offset="1" stopColor="#15171a" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#stairwell)" />
      <g filter="url(#obscure)">
        <path d="M30 0 L150 0 L260 200 L120 200 Z" fill="#6e6a62" opacity=".6" />
        {[0, 1, 2, 3, 4, 5, 6].map((step) => (
          <rect key={step} x={40 + step * 24} y={step * 26} width="120" height="10" fill="#9a958a" opacity=".55" />
        ))}
        <ellipse cx="190" cy="176" rx="70" ry="18" fill="#d9d4c8" opacity=".75" />
        <circle cx="250" cy="40" r="30" fill="#ffffff" opacity=".12" />
      </g>
      {markers.map(([x, y, number]) => (
        <g key={number}>
          <g filter="url(#obscure)" opacity=".9">
            <path d={`M${x - 7} ${y} L${x} ${y - 14} L${x + 7} ${y} Z`} fill="#f2cf2a" />
          </g>
          <text x={x - 3} y={y - 3} fontFamily="Arial,sans-serif" fontSize="8" fontWeight="700" fill="#111" opacity=".7">{number}</text>
        </g>
      ))}
      <rect x="0" y="86" width="300" height="26" fill="#0c0d0f" opacity=".92" />
      <text x="150" y="103" textAnchor="middle" fontFamily="Special Elite,monospace" fontSize="11" fill="#d8d2c4" letterSpacing="2">IMAGE OBSCURED BY THE ARCHIVE</text>
    </svg>
  );
}

/** Exhibit 9: kept in an archive sleeve; sliding it out shows only an obscured image. */
export function ExhibitSleeve({ id, style }: { id: string; style: CSSProperties }) {
  const exhibit = getArtifact(id);
  return (
    <Toggleable label={`View exhibit: ${exhibit.title}`} className="sleeve" style={style}>
      {() => (
        <>
          <figure className="photo" style={{ margin: 0, padding: '10px 10px 0', background: '#ecebe6' }}>
            <div role="img" aria-label={exhibit.alt}>
              <ObscuredSceneImage />
            </div>
            <figcaption className="cap typewriter-document" style={{ textAlign: 'left', padding: '8px 2px 10px' }}>{exhibit.caption}</figcaption>
          </figure>
          <div className="slv typewriter-document">
            <p style={{ margin: 0, fontSize: 13, letterSpacing: '.12em' }}>EXHIBIT 9</p>
            <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.45 }}>{exhibit.warning}</p>
            <p className="hint" style={{ marginTop: 12 }}>slide the photograph out</p>
          </div>
        </>
      )}
    </Toggleable>
  );
}
