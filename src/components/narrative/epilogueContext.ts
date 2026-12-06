import { createContext, useContext } from 'react';

/** 0: choose three artifacts, 1: your story revealed, 2: two accounts compared, 3: ending. */
export type EpilogueStage = 0 | 1 | 2 | 3;

export interface EpilogueState {
  stage: EpilogueStage;
  picks: string[];
  /** Index of the reader's answer to the reflection question. Kept in memory only. */
  feeling: number | null;
  togglePick: (id: string) => void;
  advance: (stage: EpilogueStage) => void;
  chooseFeeling: (index: number) => void;
  revisitScrapbook: () => void;
  returnToBeginning: () => void;
}

export const EpilogueContext = createContext<EpilogueState | null>(null);

export function useEpilogue(): EpilogueState {
  const state = useContext(EpilogueContext);
  if (!state) throw new Error('useEpilogue must be used inside EpilogueContext');
  return state;
}
