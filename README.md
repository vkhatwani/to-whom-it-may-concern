# To Whom It May Concern

## Overview

An interactive psychological narrative exploring how storytelling, selective memory, and narrative framing influence empathy and moral judgment.

Readers explore a personal scrapbook assembled by Elias Vale, gradually discovering how his presentation of his own history influences their perception of his actions.

The experience is a single scrapbook lying open on an archivist's desk at night. Readers turn its pages, open its envelopes, unfold its letters and turn its photographs over. Elias's warm, carefully chosen memories give way to tense diary entries, then to the official record, then to the voices of the people his story leaves out. It ends by asking readers to tell his story themselves.

## Research Question

How does the selective presentation of an individual's personal history through an immersive narrative influence empathy, character perception, and moral judgment?

## Features

- **An interactive scrapbook.** One open book on a desk, with nine spreads: Prologue, seven pages, and an Epilogue. Pages turn in 3D and carry their artifacts with them as they turn.
- **Personal artifacts.** These include photographs with writing on the back, a sibling's folded handmade card, a childhood crayon drawing that unfolds to reveal a promise, a sealed envelope, folded letters, diary entries, a reporter's notebook, newspaper clippings, a financial report that expands into a plain-language comparison, a folded police record, an interview transcript, and an archive exhibit kept in a sleeve.
- **Environmental storytelling.** The room light is dim and warm at first, cools as Elias's account unravels, and turns grey-blue when the record is revealed. Paper moves from soft cream to rough, crumpled notebook pages to institutional grey card.
- **Character-specific typography.** Each character writes in one consistent hand: Elias in Kalam, Mara in Caveat, June in Handlee. Childhood writing is larger and looser. As Elias unravels, his hand keeps its font but tightens, presses harder and loses its alignment.
- **Narrative progression.** Readers are carried by Elias's narration first and are invited to question it only later. His account of the night appears before the official record, which stays folded until the reader chooses to open it.
- **A reflective ending.** Readers choose three artifacts to tell Elias's story, see what they left behind, and compare two accurate accounts that differ only in order and emphasis. A final, unscored question asks whether either account changed how they felt. The answer is not stored or sent anywhere.
- **Accessibility.** Every artifact is a labelled button that works with mouse, touch and keyboard (Enter or Space). The arrow keys turn pages and Escape closes open artifacts. Reduced-motion preferences are respected. On narrow screens the book shows one page at a time.

## Technologies

- [Vite](https://vite.dev/) 8 (build tool and dev server)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 7, in strict mode
- [Tailwind CSS](https://tailwindcss.com/) 4 via `@tailwindcss/vite`, using its theme and utilities layers only. Preflight is deliberately left out so the hand-tuned paper and type are not reset.
- Custom CSS with design tokens (CSS custom properties) for the scene, paper, handwriting and animation
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- Self-hosted fonts from [Fontsource](https://fontsource.org/): Kalam, Caveat, Handlee, Special Elite, Playfair Display
- Node.js and npm

There is no backend, database, authentication or analytics. Everything runs in the browser.

## Project Structure

```text
to-whom-it-may-concern/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── backgrounds/   desk, open scrapbook, archive box
│       ├── characters/    childhood portraits of Elias and June
│       ├── photographs/   family, friendship, Lantern House, Mara
│       ├── artifacts/     documents, tape, clips, wax seal
│       └── ui/            Back and Next buttons
├── src/
│   ├── assets/fonts/      self-hosted woff2 fonts (bundled by Vite)
│   ├── components/
│   │   ├── scrapbook/     Scene, PageSpread (with the turning leaf), PageSide, PageNavigation, ChapterCard
│   │   ├── artifacts/     Photograph, Handwriting, Keepsakes, Newspaper, OfficialDocument, drawings, Tape
│   │   ├── narrative/     the epilogue: selection, personal page, comparison, final reflection
│   │   └── ui/            Toggleable (the shared open/flip/unfold interaction)
│   ├── data/
│   │   ├── narrative.ts   page sequence, titles, moods, epilogue text and reflection question
│   │   ├── artifacts.ts   every letter, diary entry, caption, record and annotation
│   │   └── assets.ts      registry of every image file
│   ├── hooks/             useToggle, useSceneFit, useTypewriter, interaction reset context
│   ├── lib/               text markup, seeded hand-wobble, crayon strokes, placement, voice-to-typography mapping
│   ├── pages/             one file per spread (Left and Right halves), the title page, and the registry
│   ├── styles/            globals, scene, scrapbook, interface, typography, artifacts, animations
│   ├── types/             TypeScript interfaces for the narrative data
│   ├── App.tsx            navigation, page turns, chapter cards, epilogue state
│   └── main.tsx
├── docs/
│   ├── design-rationale.md
│   └── asset-manifest.md
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts
```

**How a page is built.** Each file in `src/pages/` exports a `Left` and a `Right` component that place artifacts at fixed coordinates on a 585 × 690 page. Positions use the `place()` helper. Artifacts read their text from `src/data/artifacts.ts` by id, so writing can change without touching layout.

**How page turns work.** `PageSpread` renders the two visible pages plus, during a turn, a leaf whose front shows the outgoing page and whose back shows the incoming one. Each page is keyed by its index, so leaving a page resets everything on it: the card closes, letters refold.

**Story text conventions** (in `artifacts.ts`): a blank line starts a paragraph, a single newline breaks a line, `~~words~~` are crossed out, and `**words**` are pressed harder.

## Getting Started

**Prerequisites:** Node.js 20.19 or newer (22 LTS recommended) and npm 10 or newer.

```bash
git clone <your-repository-url>
cd to-whom-it-may-concern
npm install
```

## Development

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

Other scripts:

```bash
npm run lint        # Oxlint
npm run typecheck   # TypeScript project build check
```

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` type-checks and writes a static site to `dist/`. The build uses a relative base path (`base: './'` in `vite.config.ts`), so `dist/` works when served from a domain root or a sub-path such as GitHub Pages, as well as from Netlify, Vercel or any static host.

## Research Foundation

The design draws on the following research as creative constraints. It has not been evaluated with an audience, and no effects are claimed. See `docs/design-rationale.md` for how each source shaped the design.

- Green and Brock (2000)
- Cohen (2001)
- Raney (2004)
- Pedryc (2026)
- Decety and Cowell (2015)
- Green and Appel (2024)

No research papers are included in this repository.

## Credits

An academic interaction design and narrative design project by **Vanshika Khatwani**.

- Concept, narrative, characters, art direction and research framing: Vanshika Khatwani.
- Illustrations and photographs: generated with AI image tools and art-directed and supplied by the author.
- Development: built with AI assistance (Claude, by Anthropic). This includes the code-drawn elements: the children's crayon drawings, the handmade card art, the doodles and the obscured exhibit image.
- Music: "Mysterious Fog, Curious Discovery" by [Alex Morgan](https://pixabay.com/users/alex-morgan-54692529/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=575877) from [Pixabay](https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=575877).
- Fonts: Kalam, Caveat, Handlee, Playfair Display (SIL Open Font License) and Special Elite (Apache License 2.0), distributed via Fontsource.

## Disclaimer

All characters, organizations, locations specific to the story, and events depicted in this experience are fictional.

The experience contains themes of childhood adversity, interpersonal conflict, and non-graphic descriptions of murder.
