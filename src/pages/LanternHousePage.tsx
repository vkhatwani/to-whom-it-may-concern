import { Annotation, DiaryEntry, FoldedLetter } from '../components/artifacts/Handwriting';
import { DrawingKeepsake } from '../components/artifacts/Keepsakes';
import { FrontPageClipping } from '../components/artifacts/Newspaper';
import { FlipPhotograph, Photograph } from '../components/artifacts/Photograph';
import { getArtifact } from '../lib/artifacts';
import type { CSSProperties } from 'react';
import { place } from '../lib/placement';

/** Page 3: A Place of Our Own. */
export function LanternHouseLeft() {
  return (
    <>
      <Photograph id="openingPhoto" tape="c3" style={place({ left: 14, top: 36, width: 372, rotate: -2 })} />
      <DrawingKeepsake caption={getArtifact('drawingCopy').caption ?? ''} style={place({ left: 400, top: 44, width: 172, rotate: 6 })} />
      <FrontPageClipping id="openingClipping" style={place({ left: 12, top: 300, width: 384, rotate: -1 }, { '--cf': '13px' } as CSSProperties)} />
      <Annotation id="frontPage" fontSize={16} style={place({ left: 408, top: 316, width: 166, rotate: 2 })} />
      <Annotation id="fiveCopies" fontSize={18} style={place({ left: 416, top: 520, width: 156, rotate: -4 })} />
    </>
  );
}

export function LanternHouseRight() {
  return (
    <>
      <FlipPhotograph id="celebratePhoto" tape="c2" backFontSize={19} style={place({ left: 16, top: 24, width: 240, rotate: -4 })} />
      <Annotation id="everyRoom" fontSize={19} style={place({ left: 34, top: 344, width: 220, rotate: -2 })} />
      <Photograph id="groupPhoto" tape="" style={place({ left: 296, top: 32, width: 272, rotate: 4 })} />
      <DiaryEntry id="dependDiary" fontSize={17} lineHeight={26} style={place({ left: 276, top: 290, width: 296, rotate: -1.5 })} />
      <FoldedLetter id="communityLetter" heading="Dear Mr. Vale," hint="unfold the letter" fontSize={14.5} style={place({ left: 16, bottom: 10, width: 272, rotate: 2, zIndex: 3 })} />
    </>
  );
}
