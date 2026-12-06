import type { ComponentType } from 'react';
import type { PageId } from '../types/narrative';
import { AfterwordLeft, AfterwordRight } from './AfterwordPage';
import { ChildhoodLeft, ChildhoodRight } from './ChildhoodPage';
import { EpilogueLeft, EpilogueRight } from './Epilogue';
import { FriendshipLeft, FriendshipRight } from './FriendshipPage';
import { LanternHouseLeft, LanternHouseRight } from './LanternHousePage';
import { PrologueLeft, PrologueRight } from './Prologue';
import { RecordLeft, RecordRight } from './RecordPage';
import { RevelationLeft, RevelationRight } from './RevelationPage';
import { UnravelingLeft, UnravelingRight } from './UnravelingPage';

export interface PageSpreadComponents {
  Left: ComponentType;
  Right: ComponentType;
}

/** The two halves of every spread, keyed by page id from data/narrative.ts. */
export const spreads: Record<PageId, PageSpreadComponents> = {
  prologue: { Left: PrologueLeft, Right: PrologueRight },
  p1: { Left: ChildhoodLeft, Right: ChildhoodRight },
  p2: { Left: FriendshipLeft, Right: FriendshipRight },
  p3: { Left: LanternHouseLeft, Right: LanternHouseRight },
  p4: { Left: UnravelingLeft, Right: UnravelingRight },
  p5: { Left: RevelationLeft, Right: RevelationRight },
  record: { Left: RecordLeft, Right: RecordRight },
  p6: { Left: AfterwordLeft, Right: AfterwordRight },
  epilogue: { Left: EpilogueLeft, Right: EpilogueRight },
};
