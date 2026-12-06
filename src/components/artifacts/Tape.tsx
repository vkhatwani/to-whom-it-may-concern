export type TapeVariant = '' | 'c1' | 'c2' | 'c3';

/** A strip of washi tape holding an artifact to the page. */
export function Tape({ variant = '' }: { variant?: TapeVariant }) {
  return <span className={`tape ${variant}`} aria-hidden="true" />;
}
