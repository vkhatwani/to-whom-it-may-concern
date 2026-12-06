interface PageNavigationProps {
  label: string;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
}

/** Paper Back and Next buttons beneath the book. */
export function PageNavigation({ label, canGoBack, canGoForward, onBack, onForward }: PageNavigationProps) {
  return (
    <nav className="ctl" aria-label="Scrapbook pages">
      <button type="button" id="prev" disabled={!canGoBack} onClick={onBack}>Previous page</button>
      <span aria-live="polite">{label}</span>
      <button type="button" id="next" disabled={!canGoForward} onClick={onForward}>Next page</button>
    </nav>
  );
}
