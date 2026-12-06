import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CrayonFilterDefinitions } from './components/artifacts/crayon';
import { EpilogueContext, type EpilogueStage, type EpilogueState } from './components/narrative/epilogueContext';
import { ChapterCard } from './components/scrapbook/ChapterCard';
import { PageNavigation } from './components/scrapbook/PageNavigation';
import { PageSpread, type PageTurn } from './components/scrapbook/PageSpread';
import { Scene } from './components/scrapbook/Scene';
import { epilogue, pages } from './data/narrative';
import { InteractionResetContext } from './hooks/interactionReset';
import { useAmbientMusic } from './hooks/useAmbientMusic';
import { useSceneFit } from './hooks/useSceneFit';
import { TitlePage } from './pages/TitlePage';

const LAST_PAGE = pages.length - 1;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [titleVisible, setTitleVisible] = useState(true);
  const [pageIndex, setPageIndex] = useState(0);
  const [turn, setTurn] = useState<PageTurn | null>(null);
  const [visibleHalf, setVisibleHalf] = useState<0 | 1>(0);
  const [chapterCard, setChapterCard] = useState<{ page: number; key: number } | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [stage, setStage] = useState<EpilogueStage>(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [feeling, setFeeling] = useState<number | null>(null);
  const leftPage = useRef<HTMLElement>(null);
  const rightPage = useRef<HTMLElement>(null);
  const pendingFocus = useRef(false);

  const narrow = useSceneFit(visibleHalf);
  const { muted, start: startMusic, toggleMute } = useAmbientMusic();

  const showChapterCard = useCallback((page: number) => {
    if (!prefersReducedMotion()) setChapterCard({ page, key: Date.now() });
  }, []);
  const dismissChapterCard = useCallback(() => setChapterCard(null), []);

  const resetEpilogue = () => {
    setStage(0);
    setPicks([]);
    setFeeling(null);
  };

  const startTurn = (direction: 1 | -1) => {
    const target = pageIndex + direction;
    if (turn || target < 0 || target > LAST_PAGE) return;
    setTurn({ from: pageIndex, to: target, direction });
    if (narrow) setVisibleHalf(direction > 0 ? 0 : 1);
  };

  /** Next/Back: on narrow screens, first move between the two halves of a spread. */
  const go = (direction: 1 | -1) => {
    if (turn) return;
    if (narrow) {
      if (direction > 0 && visibleHalf === 0) return setVisibleHalf(1);
      if (direction < 0 && visibleHalf === 1) return setVisibleHalf(0);
    }
    startTurn(direction);
  };

  const finishTurn = () => {
    if (!turn) return;
    setPageIndex(turn.to);
    setTurn(null);
    showChapterCard(turn.to);
    pendingFocus.current = true;
  };

  // After a turn, move keyboard focus to the first thing the reader can open.
  useEffect(() => {
    if (!pendingFocus.current || turn) return;
    pendingFocus.current = false;
    const page = narrow && visibleHalf ? rightPage.current : leftPage.current;
    page?.querySelector<HTMLElement>('.tg,button')?.focus({ preventScroll: true });
  }, [pageIndex, turn, narrow, visibleHalf]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (titleVisible) return;
      if (event.key === 'Escape') {
        setResetSignal((signal) => signal + 1);
        setChapterCard(null);
        return;
      }
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const begin = () => {
    startMusic();
    setTitleVisible(false);
    showChapterCard(pageIndex);
    pendingFocus.current = true;
  };

  const epilogueState = useMemo<EpilogueState>(
    () => ({
      stage,
      picks,
      feeling,
      togglePick: (id) =>
        setPicks((current) => (current.includes(id) ? current.filter((pick) => pick !== id) : current.length < epilogue.pickCount ? [...current, id] : current)),
      advance: (next) => {
        setStage(next);
        if (narrow) setVisibleHalf(0);
      },
      chooseFeeling: setFeeling,
      revisitScrapbook: () => {
        resetEpilogue();
        setPageIndex(1);
        setVisibleHalf(0);
        showChapterCard(1);
      },
      returnToBeginning: () => {
        resetEpilogue();
        setPageIndex(0);
        setVisibleHalf(0);
        setTitleVisible(true);
      },
    }),
    [stage, picks, feeling, narrow, showChapterCard],
  );

  const page = pages[turn ? turn.to : pageIndex];
  const label = `${pages[pageIndex].label}${narrow ? ` · ${visibleHalf + 1} of 2` : ''}`;
  const busy = turn !== null;

  return (
    <InteractionResetContext.Provider value={resetSignal}>
      <EpilogueContext.Provider value={epilogueState}>
        <CrayonFilterDefinitions />
        <Scene mood={page.mood} onSwipe={go}>
          <PageSpread pageIndex={pageIndex} turn={turn} onTurnEnd={finishTurn} leftRef={leftPage} rightRef={rightPage} />
        </Scene>
        <div className="fixed left-3.5 top-3 z-20 flex gap-2">
          <button type="button" className="tb" onClick={() => setTitleVisible(true)}>&larr; Title</button>
          <button type="button" className="tb" aria-pressed={muted} onClick={toggleMute}>{muted ? 'Music: off' : 'Music: on'}</button>
        </div>
        <PageNavigation
          label={label}
          canGoBack={!busy && !(pageIndex === 0 && (!narrow || visibleHalf === 0))}
          canGoForward={!busy && !(pageIndex === LAST_PAGE && (!narrow || visibleHalf === 1))}
          onBack={() => go(-1)}
          onForward={() => go(1)}
        />
        {chapterCard && <ChapterCard key={chapterCard.key} page={pages[chapterCard.page]} onDismiss={dismissChapterCard} />}
        <TitlePage visible={titleVisible} onBegin={begin} />
      </EpilogueContext.Provider>
    </InteractionResetContext.Provider>
  );
}
