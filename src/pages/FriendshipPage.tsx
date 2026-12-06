import { Annotation, ChildNewspaper, DiaryEntry, ScrapNote } from '../components/artifacts/Handwriting';
import { UnfoldingDrawing } from '../components/artifacts/Keepsakes';
import { FlipPhotograph } from '../components/artifacts/Photograph';
import { place } from '../lib/placement';

/** Page 2: Someone Left the Light On. */
export function FriendshipLeft() {
  return (
    <>
      <FlipPhotograph id="siblingsPhoto" tape="" backFontSize={16} style={place({ left: 16, top: 44, width: 226, rotate: -3 })} />
      <DiaryEntry id="novDiary" fontSize={16} lineHeight={23} style={place({ left: 256, top: 26, width: 320, rotate: 2 })} />
      <DiaryEntry id="lightsDiary" fontSize={16} lineHeight={23} style={place({ left: 12, top: 304, width: 236, rotate: -1.5 })} />
      <Annotation id="smileNote" fontSize={17} style={place({ left: 268, top: 560, width: 300, rotate: -2 })} />
    </>
  );
}

export function FriendshipRight() {
  return (
    <>
      <UnfoldingDrawing width={300} style={place({ left: 14, top: 24 })} />
      <FlipPhotograph id="childPhoto" tape="c1" backFontSize={13} style={place({ left: 328, top: 26, width: 212, rotate: 4 })} />
      <Annotation id="maraInterview" fontSize={16} style={place({ left: 334, top: 252, width: 236, rotate: -1.5 })} />
      <ChildNewspaper id="alderNews" style={place({ left: 334, top: 398, width: 236, rotate: 2.5 })} />
      <ScrapNote id="maraScrap" style={place({ left: 18, top: 430, width: 250, rotate: -3 })} />
      <Annotation id="kitchenNote" fontSize={16} style={place({ left: 330, top: 608, width: 240, rotate: -1 })} />
    </>
  );
}
