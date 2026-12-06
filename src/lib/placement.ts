import type { CSSProperties } from 'react';

interface Placement {
  left?: number;
  top?: number;
  right?: number;
  bottom?: number;
  width?: number;
  height?: number;
  /** Degrees. Artifacts are laid down slightly askew, as in a real scrapbook. */
  rotate?: number;
  zIndex?: number;
}

/** Position of an artifact on a 585 x 690 scrapbook page. */
export function place({ rotate, ...box }: Placement, extra: CSSProperties = {}): CSSProperties {
  return { ...box, ...(rotate !== undefined ? { transform: `rotate(${rotate}deg)` } : {}), ...extra };
}
