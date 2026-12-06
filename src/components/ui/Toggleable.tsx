import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { useToggle } from '../../hooks/useToggle';

interface ToggleableProps {
  /** Accessible name, e.g. "Turn over: Family photograph". */
  label: string;
  className?: string;
  style?: CSSProperties;
  children: (open: boolean) => ReactNode;
}

/** Any artifact the reader can open, flip or unfold. Works with mouse, touch and keyboard. */
export function Toggleable({ label, className = '', style, children }: ToggleableProps) {
  const [open, toggle] = useToggle();
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };
  return (
    <div
      className={`tg ${className}${open ? ' on' : ''}`}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={label}
      style={style}
      onClick={toggle}
      onKeyDown={onKeyDown}
    >
      {children(open)}
    </div>
  );
}
