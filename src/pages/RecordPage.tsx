import { WrittenSheet } from '../components/artifacts/Handwriting';
import { ExhibitSleeve, InterviewTranscript, PoliceTimeline } from '../components/artifacts/OfficialDocument';
import { place } from '../lib/placement';

/** Page 6: The Record. Loose police documents kept with the scrapbook. */
export function RecordLeft() {
  return (
    <>
      <ExhibitSleeve id="scenePhoto" style={place({ left: 16, top: 40, width: 304, rotate: -1.5 })} />
      <PoliceTimeline id="timeline" style={place({ left: 334, top: 40, width: 240, rotate: 1.5 }, { padding: '12px 14px' })} />
      <WrittenSheet id="postMortem" paper="rec" style={place({ left: 16, top: 410, width: 556 }, { fontSize: 14, lineHeight: 1.55 })} />
    </>
  );
}

export function RecordRight() {
  return <InterviewTranscript id="interview" style={place({ left: 14, top: 26, width: 556, rotate: 0.6 })} />;
}
