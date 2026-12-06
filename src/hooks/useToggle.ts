import { useCallback, useContext, useState } from 'react';
import { InteractionResetContext } from './interactionReset';

/** Open/closed state for a tactile artifact. Closes itself when the reset signal changes. */
export function useToggle(): [boolean, () => void] {
  const resetSignal = useContext(InteractionResetContext);
  const [state, setState] = useState({ open: false, signal: resetSignal });
  if (state.signal !== resetSignal) setState({ open: false, signal: resetSignal });
  const toggle = useCallback(() => setState((current) => ({ ...current, open: !current.open })), []);
  return [state.signal === resetSignal && state.open, toggle];
}
