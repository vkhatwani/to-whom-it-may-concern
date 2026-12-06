import { Annotation, CrumpledNote, FoldedLetter, FranticEntry, WrittenSheet } from '../components/artifacts/Handwriting';
import { ExpandableReport, Fastener, ImageDocument } from '../components/artifacts/OfficialDocument';
import { getArtifact } from '../lib/artifacts';
import { Paragraphs } from '../lib/text';
import { place } from '../lib/placement';

/** Page 4: Keeping the Lights On. */
export function UnravelingLeft() {
  const maraNote = getArtifact('maraDeskNote');
  return (
    <>
      <ImageDocument id="fundingNotice" style={place({ left: 6, top: 40, width: 176, rotate: -4 })} attachment={<Fastener kind="paperclip" style={{ left: 30, top: -28, width: 26 }} />} />
      <ExpandableReport id="irregularities" style={place({ left: 196, top: 32, width: 180, zIndex: 4 })} />
      <WrittenSheet id="powerBill" paper="rec" style={place({ left: 396, top: 46, width: 150, rotate: 5 }, { fontSize: 12, lineHeight: 1.45, padding: '12px 14px' })} />
      <FranticEntry id="march3" fontSize={14.5} lineHeight={21} style={place({ left: 8, top: 244, width: 300, rotate: 1.2 })} />
      <div className="sheet txt handwriting-mara" style={place({ left: 322, top: 240, width: 250, rotate: -3 }, { fontSize: 20, lineHeight: 1.15, padding: '12px 18px' })}>
        <p className="typewriter-document" style={{ fontSize: 12, margin: '0 0 6px' }}>{maraNote.date}</p>
        <Paragraphs text={maraNote.text ?? ''} />
      </div>
      <FoldedLetter id="unsentLetter" heading="Mara," hint="unsent — unfold it" fontSize={14.5} paper="rough frantic lv2" style={place({ left: 322, bottom: 12, width: 252, rotate: 2.2, zIndex: 3 })} />
    </>
  );
}

export function UnravelingRight() {
  return (
    <>
      <FranticEntry id="march17" fontSize={14.5} lineHeight={20} style={place({ left: 6, top: 12, width: 282, rotate: -1.6 })} />
      <FranticEntry id="march24" fontSize={14.5} lineHeight={20} style={place({ left: 298, top: 16, width: 280, rotate: 1.4 })} />
      <Annotation id="careerNote" fontSize={15} style={place({ left: 20, top: 318, width: 262, rotate: -3 })} />
      <CrumpledNote id="april17" style={place({ left: 20, top: 392, width: 540, rotate: -1.4 })} />
    </>
  );
}
