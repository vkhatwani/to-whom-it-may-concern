import { Annotation, DiaryEntry } from '../components/artifacts/Handwriting';
import { GreetingCard } from '../components/artifacts/Keepsakes';
import { FlipPhotograph, FlipPortrait } from '../components/artifacts/Photograph';
import { place } from '../lib/placement';

/** Page 1: Before Everything. */
export function ChildhoodLeft() {
  return (
    <>
      <FlipPhotograph id="familyPhoto" tape="c3" backFontSize={17} style={place({ left: 16, top: 44, width: 380, rotate: -2 })} />
      <Annotation id="bigBrother" fontSize={17} style={place({ left: 408, top: 70, width: 166, rotate: 3 })} />
      <FlipPortrait id="eliasChild" tape="c1" backFontSize={13} style={place({ left: 22, top: 362, width: 184, rotate: -4 })} />
      <FlipPortrait id="juneChild" tape="" backFontSize={13} style={place({ left: 222, top: 384, width: 176, rotate: 4 })} />
      <Annotation id="alderNote" fontSize={17} style={place({ left: 412, top: 410, width: 162, rotate: -3 })} />
    </>
  );
}

export function ChildhoodRight() {
  return (
    <>
      <GreetingCard id="juneCard" style={place({ left: 306, top: 24, width: 260, height: 246, rotate: -2, zIndex: 3 })} />
      <DiaryEntry id="aprilDiary" fontSize={19} lineHeight={28} style={place({ left: 56, top: 306, width: 506, rotate: -1.5 })} />
    </>
  );
}
