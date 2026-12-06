import { useEffect, useState } from 'react';

const SCENE_WIDTH = 1672;
const LEFT_PAGE_CENTER = 517;
const RIGHT_PAGE_CENTER = 1150;

function isNarrowViewport(): boolean {
  return window.innerWidth < 820 || window.innerWidth / window.innerHeight < 1.05;
}

/**
 * Scales the fixed 1672x941 scene to the window. Wide screens see the whole spread with
 * the desk around it; narrow or portrait screens see one page at a time.
 */
export function useSceneFit(visibleHalf: 0 | 1): boolean {
  const [narrow, setNarrow] = useState(isNarrowViewport);

  useEffect(() => {
    const fit = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isNarrow = isNarrowViewport();
      setNarrow(isNarrow);
      const root = document.documentElement.style;
      if (isNarrow) {
        const scale = Math.min(width / 650, (height - 120) / 770);
        const center = visibleHalf ? RIGHT_PAGE_CENTER : LEFT_PAGE_CENTER;
        root.setProperty('--s', String(scale));
        root.setProperty('--tx', `${(SCENE_WIDTH / 2 - center) * scale}px`);
      } else {
        root.setProperty('--s', String(Math.min(width / 1880, height / 1060)));
        root.setProperty('--tx', '0px');
      }
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [visibleHalf]);

  return narrow;
}
