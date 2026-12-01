@AGENTS.md

# Abhishek weds Shveta, bride's side: project rules

This is the `bride-side` branch: the bride's-side functions, in their own look. The groom's-side site lives on `main`; do not merge one into the other.

Section 2 of `HANDOVER.md` is the content brief for this branch (the rest of that file describes the groom's-side build and is reference only). These rules hold for every change.

## Content

- Every visible string comes from `content/wedding.ts`. Components never hard-code invitation text.
- `content/wedding.ts` mirrors section 2 of `HANDOVER.md` exactly. Never change names, dates, times, spellings, punctuation or honorifics. Never add events, relatives, quotes, hashtags or a story.
- The hosts' sentence, a closing line and a family name for the R.S.V.P. are not on this site until the bride's side supplies the wording. Do not copy the groom's-side ones in.
- `npm test` compares the two files string for string. It must pass before a change is called done.
- Interface labels that are not on the card ("Tap to open", "Reveal", "Add to calendar", "Share on WhatsApp") stay as they are; add no new ones without being asked.

## Design context

- **Audience:** family and friends of all ages, arriving from a WhatsApp link on a mid-range Android phone. Desktop is secondary.
- **Tone:** a garden in morning light, like the printed functions card: ivory paper, gold lettering, hanging lanterns, jasmine and green leaves. Warm and traditional.
- **Job:** read every name, date and time without effort. Animation delights but never hides or delays information.

## Colour and type

- Colours live in `src/app/globals.css` as CSS variables and Tailwind colours, named by role: `paper` (ground), `ink` (deep green text), `gold` and `gold-deep` (lettering), `leaf`, `blush`, and their tones. No other hex in components; a new tone is a new token there. They are plain hex values because canvases and the confetti read them from script.
- Body text is `text-ink`; headings and names are `text-gold-deep`. Plain `gold` is for lines and ornaments, not small text (too little contrast on paper).
- Fonts: `font-display` (Cinzel Decorative 700) for names and headings, `font-serif` (Cormorant Garamond 500/700) for everything else, `font-deva` (Tiro Devanagari Hindi) for Devanagari. Devanagari lines carry `lang="sa"`. Dates and times use `lining-nums`.
- All artwork is original inline SVG from `src/components/ornaments`. The only pictures are the portraits in `public/portraits`, never shown wider than their natural size. No stock images, no downloaded clip-art.

## Motion

- Animate `transform` and `opacity` only. The one exception is drawing SVG strokes on (DrawSVG).
- Slow, graceful, eased. Nothing bounces or flashes. Text never moves while it is being read and is never animated out while in view.
- Every scroll scene has a reduced-motion version: complete, readable, no pinning. Read the flag from `useReducedMotion()` or use `gsap.matchMedia`.
- GSAP plugins are registered once in `src/components/motion/MotionProvider.tsx`. Use `useGSAP` with a `scope`; never a bare `useEffect` for GSAP.
- Lenis runs from the GSAP ticker in `MotionProvider` and is off for reduced motion and low-end devices. Reach it with `useMotion().getLenis()`; it may be null.
- Anything that animates on its own pauses while off-screen (lanterns sway only under an ancestor with `data-live`).

## The film and the PDF card

- Both live in `src/remotion` and reuse the site's components and `content/wedding.ts`. Inside it, everything moves by frame number: no GSAP, no CSS animation or transition (the `.film` class switches those off).
- The film's five scenes follow the website (invocation, the couple, the functions, venue, closing): when a section of the site changes, change the matching scene. The PDF card's four pages (`Card.tsx`) are those scenes in their finished pose.
- `src/remotion/schedule.ts` holds every line's timing. `npm test` fails if a line is on screen for less than 1 s plus 0.3 s per word, or if the scene lengths change.
- Soundtrack: `public/audio/film.mp3` (made by `scripts/film-music.py`, the same piece as the groom's-side film). `public/audio/wedding.mp3`, if ever added, is the website's own music.
- The film and card are files for WhatsApp only (`film/abhishek-weds-shveta.mp4`, `card/abhishek-weds-shveta.pdf`). Nothing from `src/remotion` may be imported by the site.

## Layout and build

- Mobile first at 390 px wide; check 360 px. Desktop comes after.
- Static export (`output: "export"`): no server code, no `next/image` optimisation. The only route handler is the static `functions.ics` (`dynamic = "force-static"`).
- Keep `remotion` and every `@remotion/*` package on the same exact version.
- No analytics, cookies, forms or third-party scripts.

## Commands

- `npm run dev`: develop. `/kitchen-sink` shows every building block.
- `npm run lint`, `npm run typecheck`, `npm test`: run all three before finishing a change.
- `npm run portraits`: regenerate WebP/AVIF after replacing a PNG in `public/portraits`.
- `npm run film:studio` previews the film; `film:render` writes `out/abhishek-weds-shveta.mp4` (the kept copy is in `film/`); `film:og` writes `public/og.jpg`; `npm run card` writes the PDF card to `card/`.
- `npm run build` empties `out/`, including a rendered film. Render the film after building.
