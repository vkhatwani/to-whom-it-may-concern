import type { AnimationEvent, Ref } from 'react';
import { PageSide } from './PageSide';

export interface PageTurn {
  from: number;
  to: number;
  direction: 1 | -1;
}

interface PageSpreadProps {
  pageIndex: number;
  turn: PageTurn | null;
  onTurnEnd: () => void;
  leftRef: Ref<HTMLElement>;
  rightRef: Ref<HTMLElement>;
}

/**
 * The open book. While a page turns, the leaf carries the outgoing page's artifacts on its
 * front and the incoming page's artifacts on its back, so nothing disappears mid-turn.
 */
export function PageSpread({ pageIndex, turn, onTurnEnd, leftRef, rightRef }: PageSpreadProps) {
  let leftIndex = pageIndex;
  let rightIndex = pageIndex;
  let leafFront = pageIndex;
  let leafBack = pageIndex;
  if (turn) {
    const forward = turn.direction > 0;
    leftIndex = forward ? turn.from : turn.to;
    rightIndex = forward ? turn.to : turn.from;
    leafFront = forward ? turn.from : turn.to;
    leafBack = forward ? turn.to : turn.from;
  }

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.animationName.startsWith('leaf')) onTurnEnd();
  };

  return (
    <>
      <div className="pages">
        <PageSide key={`L${leftIndex}`} ref={leftRef} pageIndex={leftIndex} side="L" />
        <PageSide key={`R${rightIndex}`} ref={rightRef} pageIndex={rightIndex} side="R" />
      </div>
      {turn && (
        <div className={`leaf mid ${turn.direction > 0 ? 'turn-forward' : 'turn-back'}`} aria-hidden="true" inert onAnimationEnd={handleAnimationEnd}>
          <i className="f">
            <PageSide pageIndex={leafFront} side="R" asLeafFace />
          </i>
          <i className="b">
            <PageSide pageIndex={leafBack} side="L" asLeafFace />
          </i>
        </div>
      )}
    </>
  );
}
