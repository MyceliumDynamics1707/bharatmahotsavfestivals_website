# Bharat Mahotsav — website

Wireframe built on Next.js 16 (App Router), Tailwind v4 and Motion. All copy is
placeholder; the structure matches the agreed content tree.

```bash
npm run dev     # http://localhost:3000
npm run build   # static export of 20 routes
npm run lint
```

## Structure

Home is a single long scroll through every section. Anything with depth also has
its own route, and the header switches between the two automatically — on `/` the
nav points at anchors, everywhere else at routes.

| Section      | On home        | Route                     |
| ------------ | -------------- | ------------------------- |
| Home         | parallax hero  | `/`                       |
| About        | `#about`       | `/about`                  |
| — BM         | programme card | `/editions`               |
| — B.C        | programme card | `/about#confluence`       |
| — BGS        | programme card | `/awards`                 |
| — Airwalks   | programme card | `/airwalks`               |
| Editions     | `#editions`    | `/editions`, `/editions/[slug]` |
| Gallery      | `#gallery`     | `/gallery`                |
| Press        | `#press`       | `/press`                  |
| Awards       | `#awards`      | `/awards`                 |
| Team         | `#team`        | `/team`                   |
| Associates   | `#associates`  | `/associates`             |
| CSR          | `#csr`         | `/csr`                    |
| Testimonials | `#testimonials`| `/testimonials`           |
| Counters     | below the hero | —                         |

## Embedding real content

Everything lives in `src/content`, typed by `src/content/types.ts`. Replace the
exported arrays and the pages follow — no component changes needed.

| File               | Holds                                              |
| ------------------ | -------------------------------------------------- |
| `site.ts`          | Brand, nav, footer, contact                        |
| `editions.ts`      | Editions and their locations                       |
| `programmes.ts`    | BM, B.C, BGS, Airwalks                             |
| `awards.ts`        | BGS categories and recipients                      |
| `airwalks.ts`      | Participants, split designer/student by `track`    |
| `gallery.ts`       | Photo and video albums                             |
| `press.ts`         | Print coverage and video ids                       |
| `team.ts`          | The four boards                                    |
| `associates.ts`    | Associate list                                     |
| `csr.ts`           | Confluence programmes and figures                  |
| `testimonials.ts`  | Quotes                                             |
| `counters.ts`      | Animated figures                                   |

**Images.** Every slot is a `<MediaFrame />`. With no `src` it draws a labelled
placeholder announcing its ratio and subject; set `src` (put files in `public/`)
and it renders a real optimised `next/image`.

```ts
cover: { src: "/editions/london-2025.jpg", alt: "Opening night" }
```

**Video.** In `press.ts` set `provider` and the bare video `id`. `<VideoEmbed />`
builds the URL and loads nothing from YouTube or Vimeo until the viewer presses
play.

**Editions** are the one collection with a detail route. Adding an entry to
`editions.ts` generates `/editions/<slug>` at build time; `slug` must be unique.

## Storyblok (branch: `storyblok`)

`editions` and `gallery` read from Storyblok when a space is connected. **With no
token set, the site falls back to the placeholder arrays in `src/content` and
renders exactly as before** — so this branch runs before you have a space.

### Connecting a space

1. Create a space at storyblok.com, then `cp .env.example .env.local` and fill in
   the **Preview** access token from Settings → Access Tokens.
2. Push the content types instead of building them by hand in the UI:
   ```bash
   npx storyblok login
   npx storyblok push-components storyblok/components.json --space <SPACE_ID>
   ```
   That creates `edition` (with nested `location` and `stat` bloks) and `album`.
3. In Storyblok, create folders `editions/` and `gallery/`, and add stories using
   those types. **The story slug becomes the URL** — a story at `editions/london-2025`
   serves `/editions/london-2025`.
4. Set the space's preview URL to `http://localhost:3000/api/draft?secret=<STORYBLOK_PREVIEW_SECRET>&slug=/`.

### How it is wired

| Concern | Where |
| --- | --- |
| Client + region | `src/storyblok/client.ts` |
| Cached fetch, draft vs published | `src/storyblok/fetch.ts` |
| Storyblok → app types | `src/storyblok/map.ts` |
| Enter / leave preview | `/api/draft`, `/api/draft/disable` |
| Publish webhook | `/api/revalidate` |
| Live editor refresh | `src/components/storyblok-bridge.tsx` |

Published reads are cached with `unstable_cache` and tagged `storyblok`. The
publish webhook calls `revalidateTag(tag, "max")` for stale-while-revalidate —
visitors get the cached page instantly while the fresh one builds behind them.

### Static rendering vs drafts

`draftMode()` is a dynamic API: touching it opts a route out of prerendering.
So it is only read when `STORYBLOK_PREVIEW=1`.

- **Unset** (production): every page prerenders, published content only.
- **`=1`** (local + preview deploys): pages render per request, editor sees drafts.

Verified: with preview off, all 12 content routes still build as Static/SSG and
only the three API routes are dynamic.

### Adding the remaining collections

The two wired collections cover every pattern — list, detail route, nested
bloks, single and multi assets. The other nine are the same three steps: add a
schema to `storyblok/components.json`, a mapper to `src/storyblok/map.ts`, and
an async getter beside the fallback array in `src/content/<file>.ts`.

## Design system

Tokens are defined once in `src/app/globals.css` under `@theme`.

- **Paper / ink** — `#f1f1ef` base, `#0c0c0d` ink, greys between. Dark sections
  are full-bleed ink panels.
- **Indigo** `#232873` — the structural accent, used for eyebrow dots, links and
  focus rings.
- **Marigold** `#d19426` — deliberately scoped to the Bharat Gaurav Samman thread
  only, so colour tells you when you are looking at the honours record. Do not
  spend it elsewhere.
- **Type** — Anek Latin for display and Anek Devanagari for the bilingual lockup
  (one family, drawn for both scripts, so they stay metrically true). Geist Sans
  for body, Geist Mono for labels and figures.

The signature element is the **Editions Ledger** (`editions-ledger.tsx`): rows on
the right, a sticky year on the left that resolves to whichever edition is
crossing the reading line. It exists because the true thing about this festival
is that it travels.

## Accessibility

- All scroll reveals fall back to visible under `@media (scripting: none)`, so
  the page is readable without JavaScript; counters swap to `<noscript>` figures.
- `prefers-reduced-motion` disables parallax, reveals and the count-up.
- Skip link, visible focus rings, keyboard-operable mobile nav.
