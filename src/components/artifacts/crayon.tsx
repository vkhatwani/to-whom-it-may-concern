export function CrayonStar({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <path
      d={`M${x - r} ${y} L${x + r} ${y + 1} M${x} ${y - r} L${x + 1} ${y + r} M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7} M${x + r * 0.7} ${y - r * 0.7} L${x - r * 0.7} ${y + r * 0.7}`}
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
  );
}

/** SVG filter that gives strokes a waxy, broken crayon texture. Rendered once per document. */
export function CrayonFilterDefinitions() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="crayon" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves={2} seed={3} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.9" numOctaves={1} seed={8} result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.9" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
