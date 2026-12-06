import { assetUrl } from '../../data/assets';
import { excerpt, getArtifact } from '../../lib/artifacts';
import { voiceClass } from '../../lib/voices';

/** A small picture of an artifact: its image, or the first line of its writing. */
export function ArtifactThumbnail({ id }: { id: string }) {
  const artifact = getArtifact(id);
  if (artifact.asset) {
    return (
      <span className="thumb">
        <img src={assetUrl(artifact.asset)} alt="" />
      </span>
    );
  }
  return <span className={`thumb t ${voiceClass(artifact.voice)}`}>{excerpt(artifact).slice(0, 80)}&hellip;</span>;
}
