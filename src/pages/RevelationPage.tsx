import { Annotation } from '../components/artifacts/Handwriting';
import { ClippingWithPhotograph } from '../components/artifacts/Newspaper';
import { CaseRecord } from '../components/artifacts/OfficialDocument';
import { getArtifact } from '../lib/artifacts';
import { Paragraphs } from '../lib/text';
import { place } from '../lib/placement';

/** Page 5: What Happened. Elias's account comes first; the record waits, folded. */
export function RevelationLeft() {
  const account = getArtifact('eliasAccount');
  return (
    <>
      <div className="sheet txt handwriting-elias" style={place({ left: 22, top: 30, width: 540 }, { fontSize: 18.5, lineHeight: 1.4, padding: '22px 28px', background: 'var(--noise),#f4eddc' })}>
        <p style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>{account.date}</p>
        <Paragraphs text={account.text ?? ''} />
      </div>
      <Annotation id="theWord" fontSize={19} style={place({ left: 60, top: 590, width: 460, rotate: -1.5 })} />
    </>
  );
}

export function RevelationRight() {
  return (
    <>
      <CaseRecord id="caseRecord" style={place({ left: 24, top: 30, width: 530, zIndex: 3 })} />
      <ClippingWithPhotograph id="convictionClipping" photographId="tapePhoto" style={place({ left: 24, top: 478, width: 536, rotate: 1 })} />
    </>
  );
}
