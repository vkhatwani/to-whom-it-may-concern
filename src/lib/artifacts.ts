import { artifacts } from '../data/artifacts';
import type { Artifact } from '../types/narrative';

/** Looks up an artifact by id. Unknown ids return a visible placeholder rather than crashing. */
export function getArtifact(id: string): Artifact {
  const artifact = (artifacts as Record<string, Artifact>)[id];
  return artifact ?? { id, title: `Missing artifact: ${id}`, voice: 'archive', text: `[Missing artifact: ${id}]` };
}

/** The first sentence-length line of an artifact, for thumbnails and summaries. */
export function excerpt(artifact: Artifact): string {
  return (artifact.text ?? '').split('\n').find((line) => line.length > 20) ?? '';
}

/** One line describing an artifact in the selection list. */
export function artifactBlurb(id: string): string {
  const artifact = getArtifact(id);
  return artifact.asset ? artifact.caption ?? '' : excerpt(artifact);
}
