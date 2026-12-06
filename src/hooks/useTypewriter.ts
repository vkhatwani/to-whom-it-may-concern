import { useEffect, useState } from 'react';

/** Reveals text one character at a time while `active` is true. */
export function useTypewriter(text: string, active: boolean, delay: number): string {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    let shown = 0;
    const timer = window.setInterval(() => {
      shown += 1;
      setCount(shown);
      if (shown >= text.length) window.clearInterval(timer);
    }, delay);
    return () => {
      window.clearInterval(timer);
      setCount(0);
    };
  }, [text, active, delay]);
  return text.slice(0, count);
}
