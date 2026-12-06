import type { Voice } from '../types/narrative';

/** Maps each voice to its shared typography classes (see styles/typography.css). */
const voiceClasses: Record<Voice, string> = {
  elias: 'handwriting-elias',
  'elias-child': 'handwriting-elias handwriting-child',
  'elias-frantic': 'handwriting-elias frantic',
  mara: 'handwriting-mara',
  'mara-child': 'handwriting-mara handwriting-child',
  june: 'handwriting-june',
  'june-child': 'handwriting-june handwriting-child',
  record: 'typewriter-document',
  archive: 'typewriter-document',
  press: 'newspaper-text',
  community: 'community',
};

export function voiceClass(voice: Voice | undefined): string {
  return voice ? voiceClasses[voice] : '';
}

export function isChildVoice(voice: Voice): boolean {
  return voice.endsWith('-child');
}
