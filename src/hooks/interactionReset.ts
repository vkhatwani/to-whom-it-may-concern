import { createContext } from 'react';

/**
 * Incremented whenever open artifacts should close (Escape key, leaving a page).
 * Every toggleable artifact listens to it.
 */
export const InteractionResetContext = createContext(0);
