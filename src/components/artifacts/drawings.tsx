import { createCrayon } from '../../lib/crayon';
import { CrayonStar } from './crayon';

const STAR_GOLD = '#e9b92a';

/** The house Elias and Mara drew together: crooked walls, yellow windows, two named stick figures. */
export function CrayonHouse({ width, showNames = true }: { width: number; showNames?: boolean }) {
  const crayon = createCrayon(42);
  const windows: [number, number][] = [[90, 124], [124, 122], [200, 120], [232, 123]];
  return (
    <svg viewBox="0 0 330 230" width={width} aria-hidden="true">
      <g filter="url(#crayon)">
        {crayon.scribble(8, 8, 170, 14, '#4a64b0', 3, 7, 0.45)}
        {crayon.scribble(14, 26, 120, 12, '#4a64b0', 3, 8, 0.35)}
        <path d="M296 18 C276 22 274 52 298 58 C284 50 284 26 296 18 Z" fill="#f3cf45" stroke="#d9a520" strokeWidth={3} />
        <CrayonStar x={250} y={22} r={6} color={STAR_GOLD} />
        <CrayonStar x={214} y={40} r={5} color={STAR_GOLD} />
        <CrayonStar x={186} y={16} r={4} color={STAR_GOLD} />
        <CrayonStar x={310} y={80} r={5} color={STAR_GOLD} />
        <CrayonStar x={30} y={48} r={5} color={STAR_GOLD} />
        {crayon.scribble(6, 198, 318, 18, '#5b9a3a', 3.4, 6, 0.85)}
        <g transform="translate(30 6) scale(.9)">
          {crayon.scribble(78, 112, 176, 82, '#d4663f', 3.6, 6, 0.8)}
          {crayon.scribble(84, 64, 140, 40, '#8e3a24', 3.6, 6, 0.55)}
          {crayon.scribble(110, 50, 90, 22, '#8e3a24', 3.4, 6, 0.55)}
          {crayon.line([[60, 118], [168, 46], [276, 104]], '#5a2614', 5)}
          {crayon.line([[74, 198], [78, 112], [262, 106], [257, 196], [74, 198]], '#6b2f1a', 4)}
          {windows.map(([x, y]) => [
            crayon.scribble(x - 3, y - 3, 30, 30, '#ffcf2e', 4, 4, 0.95),
            crayon.line([[x, y], [x + 26, y - 1], [x + 27, y + 24], [x + 1, y + 25], [x, y]], '#6b2f1a', 2.6),
          ])}
          {crayon.scribble(150, 140, 34, 56, '#ffc21a', 4, 4, 0.95)}
          {crayon.line([[152, 196], [153, 140], [182, 139], [183, 196]], '#6b2f1a', 3)}
          <circle cx={177} cy={170} r={2.6} fill="#6b2f1a" />
          {crayon.line([[84, 118], [78, 110]], '#ffd84a', 3)}
          {crayon.line([[118, 118], [114, 110]], '#ffd84a', 3)}
          {crayon.line([[230, 116], [236, 108]], '#ffd84a', 3)}
          {crayon.line([[262, 120], [270, 114]], '#ffd84a', 3)}
        </g>
        {crayon.stickFigure(30, '#3b5bab', 12)}
        {crayon.stickFigure(54, '#c0392b', -12)}
      </g>
      {showNames && (
        <>
          <text x={14} y={146} fontFamily="Kalam,cursive" fontSize={13} fill="#3b5bab" transform="rotate(-4 30 146)">ELIAS</text>
          <text x={46} y={134} fontFamily="Kalam,cursive" fontSize={13} fill="#c0392b" transform="rotate(3 58 138)">MARA</text>
        </>
      )}
    </svg>
  );
}

const CARD_LETTER_COLORS = ['#c0392b', '#2f6fb3', '#2e8b57', '#7a3f9e', '#d87a12'];

/** June's card cover: BEST BIG BROTHER, the two of them holding hands, a sun and stars. */
export function CardCoverDrawing() {
  const crayon = createCrayon(9);
  const letters = [...'BEST BIG BROTHER'];
  let x = 18;
  let row = 0;
  const positions = letters.map((character, index) => {
    if (index === 8) {
      row = 1;
      x = 36;
      return null;
    }
    const position: [number, number] = [x, row];
    x += character === ' ' || character === 'I' ? 12 : 19;
    return position;
  });
  const sunRays = [0, 45, 90, 135, 180, 225, 270, 315].map((degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return crayon.line([[222 + Math.cos(angle) * 23, 40 + Math.sin(angle) * 23], [222 + Math.cos(angle) * 33, 40 + Math.sin(angle) * 33]], '#f0a91c', 3);
  });
  return (
    <svg viewBox="0 0 260 220" aria-hidden="true">
      <g filter="url(#crayon)">
        <circle cx={222} cy={40} r={17} fill="#ffd23a" stroke="#f0a91c" strokeWidth={3} />
        {sunRays}
        <CrayonStar x={30} y={104} r={6} color={STAR_GOLD} />
        <CrayonStar x={196} y={96} r={5} color="#2f6fb3" />
        <CrayonStar x={240} y={128} r={6} color="#c0392b" />
        <CrayonStar x={18} y={170} r={5} color="#2e8b57" />
        <CrayonStar x={120} y={98} r={4} color="#7a3f9e" />
        {crayon.scribble(6, 196, 248, 16, '#5b9a3a', 3.2, 6, 0.85)}
        <circle cx={92} cy={128} r={11} stroke="#2f6fb3" strokeWidth={3} fill="#f6d7b8" />
        {crayon.line([[92, 139], [92, 172]], '#2f6fb3', 3.6)}
        {crayon.line([[92, 172], [82, 196]], '#2f6fb3', 3.4)}
        {crayon.line([[92, 172], [102, 196]], '#2f6fb3', 3.4)}
        {crayon.line([[92, 150], [122, 158]], '#2f6fb3', 3.2)}
        {crayon.line([[92, 150], [76, 162]], '#2f6fb3', 3.2)}
        <circle cx={146} cy={146} r={9} stroke="#c75c7f" strokeWidth={3} fill="#f6d7b8" />
        {crayon.line([[146, 155], [146, 178]], '#c75c7f', 3.2)}
        {crayon.scribble(138, 160, 16, 18, '#e77fa0', 3, 4, 0.9)}
        {crayon.line([[146, 178], [139, 196]], '#c75c7f', 3)}
        {crayon.line([[146, 178], [153, 196]], '#c75c7f', 3)}
        {crayon.line([[146, 163], [122, 158]], '#c75c7f', 3)}
        {crayon.line([[146, 163], [160, 172]], '#c75c7f', 3)}
      </g>
      <g fontFamily="Handlee,cursive" fontSize={27}>
        {letters.map((character, index) => {
          const position = positions[index];
          if (!position || character === ' ') return null;
          const [px, prow] = position;
          return (
            <text key={index} x={px} y={40 + prow * 32 + ((index * 7) % 5) - 2} fill={CARD_LETTER_COLORS[index % 5]} transform={`rotate(${((index * 5) % 9) - 4} ${px + 6} ${34 + prow * 30})`}>
              {character}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

/** Inside left of June's card: a heart and the two of them holding hands. */
export function CardInsideDrawing() {
  const crayon = createCrayon(33);
  return (
    <svg viewBox="0 0 260 220" aria-hidden="true">
      <g filter="url(#crayon)">
        <path d="M130 72 C112 50 86 60 92 82 C96 98 116 108 130 120 C144 108 164 98 168 82 C174 60 148 50 130 72 Z" fill="#e04a5a" stroke="#b5303f" strokeWidth={3} opacity={0.9} />
        <circle cx={98} cy={146} r={10} stroke="#2f6fb3" strokeWidth={3} fill="none" />
        {crayon.line([[98, 156], [98, 186]], '#2f6fb3', 3.2)}
        {crayon.line([[98, 186], [90, 206]], '#2f6fb3', 3)}
        {crayon.line([[98, 186], [106, 206]], '#2f6fb3', 3)}
        {crayon.line([[98, 166], [126, 172]], '#2f6fb3', 3)}
        {crayon.line([[98, 166], [84, 176]], '#2f6fb3', 3)}
        <circle cx={152} cy={160} r={8} stroke="#c75c7f" strokeWidth={3} fill="none" />
        {crayon.line([[152, 168], [152, 190]], '#c75c7f', 3)}
        {crayon.line([[152, 190], [145, 206]], '#c75c7f', 3)}
        {crayon.line([[152, 190], [159, 206]], '#c75c7f', 3)}
        {crayon.line([[152, 176], [126, 172]], '#c75c7f', 3)}
        {crayon.line([[152, 176], [166, 184]], '#c75c7f', 3)}
      </g>
      <text x={86} y={130} fontFamily="Handlee,cursive" fontSize={13} fill="#2f6fb3">ELI</text>
      <text x={142} y={144} fontFamily="Handlee,cursive" fontSize={13} fill="#c75c7f">ME</text>
    </svg>
  );
}

/** Pencil doodle on the back of Elias's photo: a house whose stairs never quite work. */
export function HouseDoodle() {
  const crayon = createCrayon(5);
  const pencil = '#6b6b6b';
  return (
    <svg className="doodle" viewBox="0 0 60 56" aria-hidden="true">
      <g filter="url(#crayon)" stroke={pencil} strokeWidth={1.8} fill="none" strokeLinecap="round">
        {crayon.line([[8, 52], [9, 26], [46, 24], [47, 52], [8, 52]], pencil, 1.8)}
        {crayon.line([[5, 28], [27, 8], [50, 26]], pencil, 1.8)}
        {crayon.line([[22, 52], [22, 38], [31, 38], [31, 52]], pencil, 1.6)}
        {crayon.line([[36, 32], [43, 32], [43, 39], [36, 39], [36, 32]], pencil, 1.4)}
        {crayon.line([[47, 52], [52, 52], [52, 47], [56, 47], [56, 42]], pencil, 1.4)}
        {crayon.line([[50, 44], [57, 50]], pencil, 1.4)}
      </g>
    </svg>
  );
}

/** A child's monster, on the back of June's photo. */
export function MonsterDoodle() {
  const crayon = createCrayon(6);
  return (
    <svg className="doodle" style={{ left: 8, right: 'auto' }} viewBox="0 0 60 56" aria-hidden="true">
      <g filter="url(#crayon)">
        <path d="M10 50 C4 30 12 12 30 12 C48 12 56 30 50 50 L44 44 L38 50 L32 44 L26 50 L20 44 Z" fill="#9b7fd1" stroke="#5b3a9e" strokeWidth={2} />
        {crayon.line([[18, 14], [14, 4]], '#5b3a9e', 2)}
        {crayon.line([[42, 14], [46, 4]], '#5b3a9e', 2)}
        <circle cx={23} cy={26} r={5} fill="#fff" stroke="#333" strokeWidth={1.4} />
        <circle cx={38} cy={26} r={5} fill="#fff" stroke="#333" strokeWidth={1.4} />
        <circle cx={24} cy={27} r={2} fill="#222" />
        <circle cx={37} cy={27} r={2} fill="#222" />
        <path d="M20 37 q10 6 20 0" stroke="#333" strokeWidth={1.6} fill="#fff" />
      </g>
    </svg>
  );
}

/** Mara's drawing for her street newspaper: a grinning girl missing a front tooth. */
export function GapToothDrawing() {
  const crayon = createCrayon(12);
  return (
    <svg viewBox="0 0 70 70" aria-hidden="true">
      <g filter="url(#crayon)">
        {crayon.scribble(16, 8, 38, 16, '#6b3a1e', 3, 4, 0.9)}
        <circle cx={35} cy={34} r={18} fill="#f6d7b8" stroke="#b07a52" strokeWidth={2.4} />
        {crayon.line([[18, 30], [14, 52]], '#6b3a1e', 4)}
        {crayon.line([[52, 30], [56, 52]], '#6b3a1e', 4)}
        <circle cx={28} cy={31} r={2} fill="#222" />
        <circle cx={42} cy={31} r={2} fill="#222" />
        <path d="M24 40 Q35 50 46 40 Z" fill="#fff" stroke="#9b2c2c" strokeWidth={2} />
        <rect x={33} y={40} width={4} height={5} fill="#9b2c2c" />
      </g>
    </svg>
  );
}

export function Smiley() {
  return (
    <svg viewBox="0 0 40 40" width={40} aria-hidden="true" style={{ position: 'absolute', right: 16, bottom: 14 }}>
      <g filter="url(#crayon)">
        <circle cx={20} cy={20} r={15} stroke="#3c2a78" strokeWidth={2.6} fill="#ffd84a" opacity={0.9} />
        <circle cx={14} cy={16} r={2} fill="#3c2a78" />
        <circle cx={26} cy={16} r={2} fill="#3c2a78" />
        <path d="M12 24 q8 8 16 0" stroke="#3c2a78" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
