// Every image used in the experience, stored locally under public/images.
const assetPaths = {
  'desk-room': 'images/backgrounds/desk-room.jpg',
  'open-scrapbook': 'images/backgrounds/open-scrapbook.webp',
  'archive-box-desk': 'images/backgrounds/archive-box-desk.webp',
  'elias-age-9': 'images/characters/elias-age-9.webp',
  'june-age-6': 'images/characters/june-age-6.webp',
  'family-porch-birthday': 'images/photographs/family-porch-birthday.webp',
  'elias-and-june-siblings': 'images/photographs/elias-and-june-siblings.webp',
  'elias-and-mara-children': 'images/photographs/elias-and-mara-children.webp',
  'lantern-house-exterior': 'images/photographs/lantern-house-exterior.webp',
  'homework-club': 'images/photographs/homework-club.webp',
  'first-fundraiser': 'images/photographs/first-fundraiser.webp',
  'mara-at-the-herald': 'images/photographs/mara-at-the-herald.webp',
  'funding-notice': 'images/artifacts/funding-notice.webp',
  'program-report-revised': 'images/artifacts/program-report-revised.webp',
  'police-case-file': 'images/artifacts/police-case-file.webp',
  'wax-seal': 'images/artifacts/wax-seal.webp',
  paperclip: 'images/artifacts/paperclip.webp',
  'binder-clip': 'images/artifacts/binder-clip.webp',
  'tape-beige': 'images/artifacts/tape-beige.webp',
  'tape-green': 'images/artifacts/tape-green.webp',
  'tape-brown': 'images/artifacts/tape-brown.webp',
  'tape-aged': 'images/artifacts/tape-aged.webp',
  'button-back': 'images/ui/button-back.webp',
  'button-next': 'images/ui/button-next.webp',
} as const;

export type AssetKey = keyof typeof assetPaths;

/** Resolves an asset key to a URL that works under any deployment base path. */
export function assetUrl(key: string): string {
  const path = (assetPaths as Record<string, string>)[key];
  return path ? `${import.meta.env.BASE_URL}${path}` : '';
}

/** CSS custom properties for images referenced from stylesheets. */
export function assetCssVariables(): Record<string, string> {
  // Absolute URLs: a url() inside a custom property resolves against the stylesheet that uses it.
  const cssUrl = (key: AssetKey) => `url("${new URL(assetUrl(key), document.baseURI).href}")`;
  return {
    '--img-room': cssUrl('desk-room'),
    '--img-book': cssUrl('open-scrapbook'),
    '--img-tape-beige': cssUrl('tape-beige'),
    '--img-tape-green': cssUrl('tape-green'),
    '--img-tape-brown': cssUrl('tape-brown'),
    '--img-tape-aged': cssUrl('tape-aged'),
    '--img-button-back': cssUrl('button-back'),
    '--img-button-next': cssUrl('button-next'),
  };
}
