# Site makeover, 19 December 2026

Status: proposed, waiting for Troels' go-ahead. Nothing is built.

## Goal

Give trhova.github.io the look of [Sprout Informatics](https://sproutinformatics.com/) and remove the portrait picture. Done when the live site shows the new look on every page, the picture is gone, and no text has changed.

## What exists

- Next.js 14 static export, Tailwind plus one 1,301-line `app/globals.css`. Push to `main` deploys through GitHub Actions.
- Pages: home, publications, writing, resources, inspirations, links, CV, guides (one MDX guide with its own fonts and theme).
- The only picture is `public/mugshot.png` (1024 × 1024), shown on the homepage from `data/profile.json`.
- Earlier rework to avoid: the 2 October 2026 refresh rewrote the text and added a large illustrated hero. Troels had both reverted ([report](../reports/website-refresh-2026-10-02.md)). This plan therefore changes looks only.

## What the reference does (read from its HTML and CSS)

- Serif body text (Literata, 18 px, line height 1.65) and a handwritten font (Caveat) for the logo and section headings.
- Ivory page (#F7F9FA), dark ink text, full-width bands in deep teal (#0B5B63) and blue (#2D77B8) with white text, one green accent (#93C657).
- A large serif headline, small uppercase label above each section, lists shown as outlined pills, pill-shaped buttons, a slim fixed top bar, a teal footer.
- Hand-drawn botanical line art as decoration.

Not verified: the screenshots of both sites were taken but could not be viewed in this session, so the description rests on the code. The assumption that the portrait is the AI picture rests on it being the only picture on the site.

## Approach

Restyle the existing pages in place: new fonts, palette, bands, pills and spacing in `globals.css` and the shared components, with small layout changes to the homepage. Content files in `data/` and `content/` stay untouched.

Rejected: rebuilding the site as plain HTML like the reference. It would discard the working guides system and deploy flow for no visual gain.

Decisions proposed:

1. The homepage opens with name and tagline as a large serif headline, with no portrait. A real photo can be added later if Troels supplies one.
2. Same structure and type as the reference, with the site's own colours kept close to it: ivory, deep teal bands, one green accent. The reference's logo, drawings and text are not reused.
3. No generated illustrations or decorative art. Typography and colour carry the design.
4. The dark theme stays and gets a matching dark palette.
5. The guide article keeps its reading layout and takes only the new top bar, footer and colours.

## Phases

1. Homepage, top bar and footer, built locally. Checkpoint: desktop and phone screenshots sent to Troels.
2. The other pages (publications, writing, resources, inspirations, links, CV, guides).
3. Publish, then check the live site.

## Acceptance checks

- `npm run build` passes.
- Screenshots of all eight pages at 1440 and 390 pixels wide, light and dark: no sideways scrolling, no broken images, text readable on every band.
- `mugshot.png` is not in the built site and nothing refers to it.
- `git diff` shows no change under `data/` or `content/` except the removed `headshot` field.
- The live homepage serves the new fonts and stylesheet after the deploy.

## Risks

| Risk | Cheapest way to retire it |
|---|---|
| The look misses what Troels likes about the reference | Phase 1 checkpoint before the other pages |
| Handwritten headings look childish on a CV-like site | Show the homepage with and without them at the checkpoint |
| Web fonts fail to load in the build | Use `next/font`, as the guides already do; the build fails loudly if not |
| Old CSS classes left behind break a page | Screenshot every page, not only the homepage |

## Out of scope

New or rewritten text, new sections, a new photo, illustrations, changes to publications or the guide's content.

## Effort

One working session.
