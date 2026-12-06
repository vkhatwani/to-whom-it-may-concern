import { epilogue } from '../../data/narrative';
import { useEpilogue } from './epilogueContext';

function AccountPaper({ index, tilt }: { index: number; tilt: number }) {
  const account = epilogue.accounts[index];
  return (
    <div className="acct fadein" style={{ position: 'absolute', left: 14, right: 14, top: 60, transform: `rotate(${tilt}deg)` }}>
      <h4>{account.label.toUpperCase()}</h4>
      <p style={{ margin: 0 }}>{account.text}</p>
    </div>
  );
}

/** Stage 3, left page: the heading and Account A. */
export function AccountA() {
  return (
    <>
      <p className="typewriter-document fadein" style={{ position: 'absolute', left: 14, top: 14, margin: 0, fontSize: 15, letterSpacing: '.14em', color: '#6b5236' }}>
        {epilogue.twoWays.toUpperCase()}
      </p>
      <AccountPaper index={0} tilt={-1} />
    </>
  );
}

/** Stage 3, right page: Account B and the reflection question. Answers are not stored or sent. */
export function AccountBWithReflection() {
  const { feeling, chooseFeeling, advance } = useEpilogue();
  const { reflect } = epilogue;
  return (
    <>
      <AccountPaper index={1} tilt={1} />
      <div style={{ position: 'absolute', left: 14, right: 14, top: 400 }}>
        <p className="typewriter-document" style={{ margin: '0 0 10px', fontSize: 16 }}>{reflect.question}</p>
        <div className="opts" role="group" aria-label={reflect.question}>
          {reflect.options.map((option, index) => (
            <button key={option} type="button" aria-pressed={feeling === index} onClick={() => chooseFeeling(index)}>
              {option}
            </button>
          ))}
        </div>
        {feeling !== null && (
          <div className="fadein mt-3.5 flex items-end justify-between gap-3">
            <div>
              {reflect.after.map((line) => (
                <p key={line} className="truth" style={{ margin: 0, fontSize: 19 }}>{line}</p>
              ))}
            </div>
            <button type="button" className="btn" onClick={() => advance(3)}>Continue</button>
          </div>
        )}
      </div>
    </>
  );
}
