import { Photograph } from '../components/artifacts/Photograph';
import { SealedEnvelope } from '../components/artifacts/Keepsakes';
import { StickyNote, WrittenSheet } from '../components/artifacts/Handwriting';
import { place } from '../lib/placement';

export function PrologueLeft() {
  return (
    <>
      <WrittenSheet id="accession" paper="rec" style={place({ left: 20, top: 46, width: 350, rotate: -1 }, { fontSize: 14, lineHeight: 1.55 })} />
      <Photograph id="boxPhoto" tape="c3" style={place({ left: 262, top: 330, width: 300, rotate: 3 })} />
      <StickyNote id="juneNote" style={place({ left: 40, top: 480, width: 230, rotate: -3 })} />
    </>
  );
}

export function PrologueRight() {
  return <SealedEnvelope id="eliasLetter" style={place({ left: 110, top: 400, width: 360, height: 210 })} />;
}
