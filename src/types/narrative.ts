/** Whose hand (or which institution) produced a piece of writing. */
export type Voice =
  | 'elias'
  | 'elias-child'
  | 'elias-frantic'
  | 'mara'
  | 'mara-child'
  | 'june'
  | 'june-child'
  | 'record'
  | 'archive'
  | 'press'
  | 'community';

export type Mood = 'warm' | 'uneasy' | 'cold' | 'grief' | 'reflect';

export type PageId = 'prologue' | 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'record' | 'p6' | 'epilogue';

export interface NarrativePage {
  id: PageId;
  label: string;
  /** Empty for the prologue, which shows only its label. */
  title: string;
  /** Design note describing the intended emotional goal. Not shown to readers. */
  goal: string;
  mood: Mood;
}

export interface ProjectMeta {
  title: string;
  caseNumber: string;
  convictionDate: string;
  archive: string;
  accession: string;
}

export interface Artifact {
  id: string;
  title: string;
  voice: Voice;
  /** Key into the asset registry in data/assets.ts. */
  asset?: string;
  alt?: string;
  caption?: string;
  /** Writing on the back of a photograph or inside a card. */
  back?: string;
  backVoice?: Voice;
  date?: string;
  text?: string;
  /** Small archive label shown on official documents. */
  archival?: string;
  doodle?: 'house' | 'monster';
  /** How far Elias's handwriting has unravelled (1 to 3). */
  level?: number;
  loud?: string;
  last?: string;
  heading?: string;
  columns?: string[];
  rows?: string[][];
  signed?: string;
  fields?: string[][];
  byline?: string;
  warning?: string;
  /** Interview transcript lines: [speaker, words]. */
  lines?: string[][];
  note?: string;
}

export interface NarrativeAccount {
  label: string;
  text: string;
}

export interface EpilogueContent {
  question: string;
  pickCount: number;
  confirm: string;
  choices: string[];
  told: string[];
  twoWays: string;
  accounts: NarrativeAccount[];
  reflect: { question: string; options: string[]; after: string[] };
  lastLine: string;
  links: string[];
}
