import { FoldedLetter, ReporterNotebook, WrittenSheet } from '../components/artifacts/Handwriting';
import { OpenDrawing } from '../components/artifacts/Keepsakes';
import { FlipLetter, FlipPhotograph, Photograph } from '../components/artifacts/Photograph';
import { place } from '../lib/placement';

/** Page 7: Afterword. Mara's own words, Elias's closing letter, and June's reply to him. */
export function AfterwordLeft() {
  return (
    <>
      <FoldedLetter id="maraLetter" heading="Elias," hint="unfold the letter" fontSize={20} style={place({ left: 18, top: 36, width: 372, rotate: -1, zIndex: 3 }, { background: 'var(--noise),#fbf3e2' })} />
      <Photograph id="maraPhoto" tape="c1" style={place({ left: 398, top: 40, width: 174, rotate: 5 })} />
      <ReporterNotebook id="maraNotebook" style={place({ left: 22, top: 300, width: 548, rotate: 1 })} />
    </>
  );
}

export function AfterwordRight() {
  return (
    <>
      <WrittenSheet id="closingLetter" style={place({ left: 14, top: 24, width: 362, rotate: -1 }, { fontSize: 15.5, lineHeight: 1.36, padding: '18px 22px', background: 'var(--noise),#f4eddc' })} />
      <FlipPhotograph id="openingPhoto" tape="c3" backFontSize={17} style={place({ left: 390, top: 34, width: 186, rotate: 4 })} />
      <OpenDrawing width={180} style={place({ left: 392, top: 270, rotate: -3 })} />
      <FlipLetter id="juneFinal" frontFontSize={14.5} backFontSize={18} style={place({ left: 12, top: 424, width: 372, rotate: 1.5, zIndex: 3 })} />
    </>
  );
}
