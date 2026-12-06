import { epilogue, pages } from '../../data/narrative';
import { getArtifact } from '../../lib/artifacts';
import { Tape, type TapeVariant } from '../artifacts/Tape';
import { ArtifactThumbnail } from './ArtifactThumbnail';
import { useEpilogue } from './epilogueContext';

const SLOT_POSITIONS: { left: number; top: number; rotate: number; tape: TapeVariant }[] = [
  { left: 12, top: 180, rotate: -3, tape: 'c3' },
  { left: 200, top: 160, rotate: 2, tape: 'c1' },
  { left: 388, top: 182, rotate: -2, tape: '' },
];

/** Stages 1 and 2, left page: the reader's own three-artifact story. */
export function PersonalScrapbookPage() {
  const { picks, stage } = useEpilogue();
  const epiloguePage = pages[pages.length - 1];
  return (
    <>
      <p className="tab" style={{ position: 'absolute' }}>
        {epiloguePage.label} &middot; {epiloguePage.title}
      </p>
      <h3 className="typewriter-document" style={{ position: 'absolute', left: 14, top: 50, margin: 0, fontSize: 34, color: '#3a2716' }}>Your page</h3>
      <p className="typewriter-document" style={{ position: 'absolute', left: 14, top: 110, margin: 0, fontSize: 14, color: '#6b5236' }}>
        {picks.length} of {epilogue.pickCount}
      </p>
      {SLOT_POSITIONS.map((slot, index) => {
        const id = picks[index];
        return id ? (
          <div key={index} className="slotc" style={{ left: slot.left, top: slot.top, transform: `rotate(${slot.rotate}deg)` }}>
            <Tape variant={slot.tape} />
            <ArtifactThumbnail id={id} />
            <p>{getArtifact(id).title}</p>
          </div>
        ) : (
          <div key={index} className="slotc empty" style={{ left: slot.left, top: slot.top }}>{index + 1}</div>
        );
      })}
      {stage === 1 && (
        <div className="fadein" style={{ position: 'absolute', left: 14, right: 14, top: 450 }}>
          {epilogue.told.map((line, index) => (
            <p key={line} className="truth" style={{ margin: `${index ? 10 : 0}px 0 0` }}>{line}</p>
          ))}
        </div>
      )}
    </>
  );
}
