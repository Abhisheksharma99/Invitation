# Abhishek weds Shveta: bride's side

The `bride-side` branch: a single-page, mobile-first invitation to the bride's-side functions
(Haldi, Lunch, Mehndi, DJ Night, Marriage), in its own ivory, gold and garden-green look.
The groom's-side site is the `main` branch. Section 2 of `HANDOVER.md` is the content brief;
`CLAUDE.md` holds the project rules.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run lint`, `npm run typecheck` and `npm test` should all pass before a change ships.
`npm run build` writes the static site to `out/`.

## Change things

| What | Where |
|---|---|
| Any text on the invitation | `content/wedding.ts`, and the same line in section 2 of `HANDOVER.md` (a test compares the two) |
| Portraits | Replace the PNG in `public/portraits/` under the same name, then `npm run portraits` |
| Music | Add `public/audio/wedding.mp3`; the music toggle appears by itself |
| Exact map pin | `VENUE_MAP_PIN` in `src/lib/venue.ts` |
| Hosts' sentence, closing line | Not on this site yet. Send the bride's-side wording and they can be added |

## Personal links

Put the guest's name at the end of the address and the opening screen greets them:
"Dear Sharma Ji, you are warmly invited to the wedding of Abhishek & Shveta".

| Link | Greeting |
|---|---|
| `https://SITE/Sharma-Ji` | Dear Sharma Ji, (hyphens become spaces) |
| `https://SITE/?to=Sharma Ji` | Dear Sharma Ji, (works on any host, keeps hyphens) |
| `https://SITE/` | no greeting |

The short form needs the rewrite in `vercel.json`. Names may contain letters of any script,
spaces, dots, apostrophes and hyphens, up to 40 characters.

## Link preview, film and PDF

```bash
npm run og            # writes public/og.jpg, the card WhatsApp shows with the link
```

`film/` and `card/` hold the groom's-side film and PDF card as files. They are made on
`main` and do not show this branch's functions.

## Deploy

Deploy this branch as its own Vercel project: Add New > Project > import the same
repository, then in Settings > Git (or Environments > Production) set the production
branch to `bride-side`. Every push to `bride-side` then deploys this site, and `main`
keeps deploying the groom's-side project. It is a static export; the page is marked noindex.
