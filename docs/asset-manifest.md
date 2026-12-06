# Asset Manifest

All image assets used by the experience have been exported into `public/images/`. No image is loaded from a remote or temporary URL.

| Asset | File | Folder | Used on | Exported |
|---|---|---|---|---|
| Archivist's desk at night (background around the book) | `desk-room.jpg` | `public/images/backgrounds/` | All spreads; title screen backdrop | Yes |
| Open blank scrapbook (book and page-turn texture) | `open-scrapbook.webp` | `public/images/backgrounds/` | All spreads | Yes |
| Archive box on a desk | `archive-box-desk.webp` | `public/images/backgrounds/` | Title screen; Prologue | Yes |
| Elias, age 9 (portrait) | `elias-age-9.webp` | `public/images/characters/` | Page 1 | Yes |
| June, age 6 (portrait) | `june-age-6.webp` | `public/images/characters/` | Page 1 | Yes |
| Family on the porch | `family-porch-birthday.webp` | `public/images/photographs/` | Page 1 | Yes |
| Elias and June as children | `elias-and-june-siblings.webp` | `public/images/photographs/` | Page 2 | Yes |
| Elias and Mara as children | `elias-and-mara-children.webp` | `public/images/photographs/` | Page 2; Epilogue | Yes |
| Lantern House exterior | `lantern-house-exterior.webp` | `public/images/photographs/` | Page 3; Page 5 (news photo); Page 7; Epilogue | Yes |
| Homework club | `homework-club.webp` | `public/images/photographs/` | Page 3 | Yes |
| Elias and Mara at the first fundraiser | `first-fundraiser.webp` | `public/images/photographs/` | Page 3 | Yes |
| Mara at the Herald | `mara-at-the-herald.webp` | `public/images/photographs/` | Page 7 | Yes |
| Funding notice | `funding-notice.webp` | `public/images/artifacts/` | Page 4 | Yes |
| Program report marked REVISED | `program-report-revised.webp` | `public/images/artifacts/` | Page 4; Epilogue | Yes |
| Police case file stamped CONVICTED | `police-case-file.webp` | `public/images/artifacts/` | Epilogue (thumbnail) | Yes |
| Wax seal | `wax-seal.webp` | `public/images/artifacts/` | Prologue | Yes |
| Paperclip | `paperclip.webp` | `public/images/artifacts/` | Page 4 | Yes |
| Binder clip | `binder-clip.webp` | `public/images/artifacts/` | Page 4 | Yes |
| Washi tape: beige, green, brown, aged | `tape-beige.webp`, `tape-green.webp`, `tape-brown.webp`, `tape-aged.webp` | `public/images/artifacts/` | Throughout | Yes |
| Paper Back and Next buttons | `button-back.webp`, `button-next.webp` | `public/images/ui/` | Navigation | Yes |
| Favicon | `favicon.svg` | `public/` | Browser tab | Yes |

## Drawn in code (no image file)

These visuals are SVG components in `src/components/artifacts/drawings.tsx` and `OfficialDocument.tsx`, so they ship with the source:

- The childhood crayon drawing of the house
- June's card, cover and inside
- The pencil house doodle and the monster doodle
- Mara's *Alder Street News* drawing and her smiley
- The obscured Exhibit 9 stairwell image
- The police tape overlay

## Optional replacements

If you later want hand-made scans instead of the code-drawn versions, add a file to `public/images/artifacts/`, register it in `src/data/assets.ts`, and swap the component for a `Photograph`:

- A crayon drawing of the house (3:2)
- June's card, front and inside (13:11)
