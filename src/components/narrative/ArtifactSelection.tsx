import { epilogue } from '../../data/narrative';
import { artifactBlurb, getArtifact } from '../../lib/artifacts';
import { ArtifactThumbnail } from './ArtifactThumbnail';
import { useEpilogue } from './epilogueContext';

/** Stage 1, right page: pick exactly three of the eight artifacts. */
export function ArtifactSelection() {
  const { picks, togglePick, advance } = useEpilogue();
  const full = picks.length >= epilogue.pickCount;
  return (
    <>
      <p className="typewriter-document" style={{ position: 'absolute', left: 10, right: 10, top: 8, margin: 0, fontSize: 16, lineHeight: 1.45 }}>{epilogue.question}</p>
      <div className="ch" style={{ position: 'absolute', left: 10, right: 10, top: 84 }}>
        {epilogue.choices.map((id) => {
          const chosen = picks.includes(id);
          return (
            <button key={id} type="button" aria-pressed={chosen} disabled={!chosen && full} onClick={() => togglePick(id)}>
              <ArtifactThumbnail id={id} />
              <span>
                <b>{getArtifact(id).title}</b>
                <small>{artifactBlurb(id).slice(0, 60)}</small>
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" className="btn" style={{ position: 'absolute', right: 10, bottom: 6 }} disabled={picks.length !== epilogue.pickCount} onClick={() => advance(1)}>
        {epilogue.confirm}
      </button>
    </>
  );
}

/** Stage 2, right page: everything the reader left out. */
export function LeftBehind() {
  const { picks, advance } = useEpilogue();
  const remaining = epilogue.choices.filter((id) => !picks.includes(id));
  return (
    <>
      <div className="left fadein" style={{ position: 'absolute', left: 10, right: 10, top: 40 }}>
        {remaining.map((id) => (
          <div key={id}>
            <ArtifactThumbnail id={id} />
            <p>{getArtifact(id).title}</p>
          </div>
        ))}
      </div>
      <button type="button" className="btn" style={{ position: 'absolute', right: 10, bottom: 10 }} onClick={() => advance(2)}>
        {epilogue.twoWays}
      </button>
    </>
  );
}
