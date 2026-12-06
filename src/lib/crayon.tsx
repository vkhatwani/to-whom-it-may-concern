import type { ReactElement } from 'react';
import { createRandom } from './random';

type Point = [number, number];

/**
 * A seeded "crayon": every stroke is nudged by a little hand wobble, so children's drawings
 * look hand-made but render identically every time. Strokes must be drawn in a fixed order.
 */
export function createCrayon(seed: number) {
  const random = createRandom(seed);
  let key = 0;
  const wobble = (value: number, amount = 2) => (value + (random() - 0.5) * amount).toFixed(1);

  /** Back-and-forth colouring, deliberately going over the lines. */
  const scribble = (x: number, y: number, width: number, height: number, color: string, strokeWidth = 3.2, step = 5, opacity = 0.9): ReactElement => {
    let d = `M${wobble(x)} ${wobble(y + height)}`;
    for (let i = 0; i <= width / step; i += 1) {
      d += ` L${wobble(x + i * step, 3)} ${wobble(i % 2 ? y - 2 : y + height + 2, 4)}`;
    }
    return <path key={key++} d={d} stroke={color} strokeWidth={strokeWidth} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={opacity} />;
  };

  const line = (points: Point[], color: string, strokeWidth = 4): ReactElement => (
    <path
      key={key++}
      d={`M${points.map(([px, py]) => `${wobble(px)} ${wobble(py)}`).join(' L')}`}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  /** A stick figure standing on the ground line of the house drawing. */
  const stickFigure = (x: number, color: string, arm: number): ReactElement[] => [
    <circle key={key++} cx={x} cy={164} r={8} stroke={color} strokeWidth={3} fill="none" />,
    line([[x, 172], [x + 1, 190]], color, 3),
    line([[x + 1, 190], [x - 6, 204]], color, 3),
    line([[x + 1, 190], [x + 8, 204]], color, 3),
    line([[x, 178], [x + arm, 183]], color, 3),
    line([[x, 178], [x - arm * 0.8, 186]], color, 3),
  ];

  return { scribble, line, stickFigure };
}

