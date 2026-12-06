import { useEffect, useRef } from 'react';
import { assetUrl } from '../data/assets';
import { meta } from '../data/narrative';
import { useTypewriter } from '../hooks/useTypewriter';

/** The opening screen: the archive box, and the salutation typed out. */
export function TitlePage({ visible, onBegin }: { visible: boolean; onBegin: () => void }) {
  const salutation = `${meta.title}:`;
  const typed = useTypewriter(salutation, visible, 80);
  const beginButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (visible) beginButton.current?.focus();
  }, [visible]);

  return (
    <div className={`intro${visible ? '' : ' gone'}`} aria-hidden={!visible} inert={!visible}>
      <div className="ib">
        <img className="box" src={assetUrl('archive-box-desk')} alt="An archive box on a desk, with loose photographs beside it" />
        <h1 aria-label={meta.title}>
          {typed}
          <i aria-hidden="true">|</i>
        </h1>
        <p>BRIAR GLEN HISTORICAL ARCHIVE &middot; ACCESSION {meta.accession}</p>
        <p className="sub">Personal effects of Elias Vale. Kept as found.</p>
        <button type="button" className="btn" ref={beginButton} onClick={onBegin}>Begin</button>
      </div>
    </div>
  );
}
