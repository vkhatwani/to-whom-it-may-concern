import type { Ref } from 'react';
import { pages } from '../../data/narrative';
import { spreads } from '../../pages/registry';

interface PageSideProps {
  pageIndex: number;
  side: 'L' | 'R';
  /** Inside the turning leaf the page is only a picture: no labels, no focus. */
  asLeafFace?: boolean;
  ref?: Ref<HTMLElement>;
}

function PageTab({ pageIndex }: { pageIndex: number }) {
  const page = pages[pageIndex];
  return (
    <p className="tab">
      {page.label}
      {page.title && <> &middot; {page.title}</>}
    </p>
  );
}

/** One page of a spread: its tab (on the left) and its artifacts. */
export function PageSide({ pageIndex, side, asLeafFace = false, ref }: PageSideProps) {
  const page = pages[pageIndex];
  const { Left, Right } = spreads[page.id];
  const Content = side === 'L' ? Left : Right;
  const showTab = side === 'L' && page.id !== 'epilogue';
  const content = (
    <>
      {showTab && <PageTab pageIndex={pageIndex} />}
      <Content />
    </>
  );
  if (asLeafFace) {
    return (
      <div className="pg" data-mood={page.mood}>
        {content}
      </div>
    );
  }
  return (
    <section ref={ref} className={`pg ${side}`} data-mood={page.mood} aria-label={`${page.label}${page.title ? `, ${page.title}` : ''}, ${side === 'L' ? 'left' : 'right'} page`}>
      {content}
    </section>
  );
}
