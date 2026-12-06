import { epilogue, meta } from '../../data/narrative';
import { OpenDrawing } from '../artifacts/Keepsakes';
import { useEpilogue } from './epilogueContext';

/** Stage 4, left page: the childhood drawing returns with Elias's last line. */
export function ReturningDrawing() {
  return (
    <>
      <OpenDrawing className="fadein" width={400} style={{ position: 'absolute', left: 92, top: 40, transform: 'rotate(-2deg)' }} />
      <p className="handwriting-elias fadein slow" style={{ position: 'absolute', left: 40, right: 40, top: 560, margin: 0, textAlign: 'center', fontSize: 28, color: '#26304a' }}>
        {epilogue.lastLine}
      </p>
    </>
  );
}

/** Stage 4, right page: the title, and two quiet ways onward. */
export function ClosingTitle() {
  const { revisitScrapbook, returnToBeginning } = useEpilogue();
  return (
    <div className="fadein slow" style={{ position: 'absolute', left: 20, right: 20, top: 220, textAlign: 'center', animationDelay: '4.2s' }}>
      <h2 className="typewriter-document" style={{ margin: '0 0 28px', fontSize: 44, lineHeight: 1.1, fontWeight: 400, color: '#2b241d' }}>{meta.title}</h2>
      <button type="button" className="quiet" onClick={revisitScrapbook}>{epilogue.links[0]}</button> &nbsp;{' '}
      <button type="button" className="quiet" onClick={returnToBeginning}>{epilogue.links[1]}</button>
    </div>
  );
}
