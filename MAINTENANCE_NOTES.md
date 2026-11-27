# Website maintenance notes

This file is for local maintenance context only. It is stored in the repo, but it is not rendered on the website.

## Repo and deploy

- Local repo: `/home/trhova/troels-site`
- GitHub repo: `Trhova/Trhova.github.io`
- Live site: `https://trhova.github.io/`
- Deployment is automatic through GitHub Actions on push to `main`
- GitHub Pages source is already set to `GitHub Actions`

Normal update flow:

1. Edit content or code locally
2. Run `npm run build`
3. Commit
4. Push to `main`
5. Wait for the GitHub Actions Pages workflow to finish

You do not need to trigger a manual build in GitHub if the push succeeds.

## Main content files

Most routine edits are in these files:

- `data/profile.json`
  - homepage name, tagline, links, about text
- `data/publications.json`
  - publications page content
- `data/writing.json`
  - writing page cards and repo links
- `data/inspirations.json`
  - inspirations page content
- `app/resources/page.tsx`
  - resources page cards
- `app/cv/page.tsx`
  - CV page layout and placeholder sections
- `app/page.tsx`
  - homepage layout, right-hand card, headshot block

## Guides infrastructure

The guides system is now part of this repo and is designed so future guides can be added without changing the navigation logic each time.

Core files:

- `data/guides.ts`
  - main registry for all guides
  - controls nav dropdown content, `/guides/` landing page content, published vs coming-soon state, ordering, descriptions, and tags
- `content/guides/*.mdx`
  - one MDX file per published guide
  - current live guide: `content/guides/bulk-rna-seq.mdx`
- `content/guides/index.ts`
  - explicit map from guide slug to the MDX module used by the dynamic route
- `app/guides/page.tsx`
  - `/guides/` landing page
- `app/guides/[slug]/page.tsx`
  - static guide route generator for published guides
- `components/GuidesMenu.tsx`
  - desktop nav dropdown under `Guides`
- `components/guides/*`
  - reusable guide-only UI blocks such as callouts, method cards, pipeline overview, scrollable tables, and the dedicated guide page layout
- `lib/guides.ts`
  - guide lookup helpers and heading extraction for the guide TOCs
- `next.config.js`
  - MDX support is enabled here with `@next/mdx`
- `mdx-components.tsx`
  - required by Next MDX setup

How the guide system works:

- `data/guides.ts` is the source of truth for what appears in navigation and on the guides landing page
- entries with `status: "published"`:
  - appear as clickable links in the dropdown
  - appear in the published section on `/guides/`
  - are statically generated under `/guides/[slug]/`
  - should have a matching MDX file in `content/guides/`
  - should have a matching entry in `content/guides/index.ts`
- entries with `status: "coming-soon"`:
  - appear in the dropdown and guides landing page
  - do not generate a route
  - do not need an MDX file yet

### How to add a new published guide

1. Add the guide metadata entry to `data/guides.ts`
   - set `slug`, `title`, `description`, `order`, `tags`
   - change `status` to `"published"`
2. Create the content file at `content/guides/<slug>.mdx`
3. Export that MDX file from `content/guides/index.ts`
   - add the module to the `guideModules` map using the same slug
   - set `pageTitle` and `eyebrow` there if needed
4. Run `npm run build`
5. Commit and push to `main`

If you only want to show a future guide in the menu before it exists:

1. Add it to `data/guides.ts`
2. Keep `status: "coming-soon"`
3. Do not create the MDX file yet

### Guide styling notes

- The guide pages intentionally use a different visual language from the rest of the site
- The dedicated guide shell is in `components/guides/GuidePageLayout.tsx`
- Global guide-specific styles live in `app/globals.css` under the `.guide-*` selectors
- If you want all future guides to keep the same guide look, reuse the existing guide components instead of inventing a new page style each time

### TOC and heading behavior

- The table of contents is generated from `##` and `###` headings in the MDX source
- Heading parsing is handled in `lib/guides.ts`
- If a heading does not show up in the TOC, check the MDX heading level first

### Guide-related sanity checks

For the guides only:

```bash
cd /home/trhova/troels-site
npm run build
find out/guides -maxdepth 3 -type f | sort
```

Useful file scans:

```bash
rtk rg -n "status:|slug:|title:" /home/trhova/troels-site/data/guides.ts /home/trhova/troels-site/content/guides
rtk rg -n "guideModules|publishedGuides|getGuideHeadings|GuidesMenu" /home/trhova/troels-site
```

## Current known state

- The site is live and working from `main`
- GitHub Pages deploy works
- The repo must stay public for free GitHub Pages hosting
- There is an existing non-blocking Next.js warning from `app/page.tsx` because the headshot still uses raw `<img>` instead of `next/image`

## Things that were intentionally left rough

- `CV` page is still a placeholder and is split into `Wetlab` and `Drylab` panes
- If that page should look finished, replace the placeholder text or temporarily remove it from navigation

## Link sanity checks

When asked to "check the site" or "reality check the website", verify these first:

- homepage: `https://trhova.github.io/`
- writing: `https://trhova.github.io/writing/`
- resources: `https://trhova.github.io/resources/`
- cv: `https://trhova.github.io/cv/`

Useful local checks:

```bash
cd /home/trhova/troels-site
npm run build
```

For placeholder scans:

```bash
rtk rg -n "placeholder|PLACEHOLDER|TODO|TBD|REPLACE_WITH|coming soon|FIXME" /home/trhova/troels-site
```

For quick link scans:

```bash
rtk rg -n "https?://|mailto:" /home/trhova/troels-site/app /home/trhova/troels-site/data
```

## GitHub Pages troubleshooting

If the site stops updating:

1. Confirm the push reached `main`
2. Check the `Actions` tab in GitHub
3. Open the latest `Deploy to GitHub Pages` run
4. If it failed before Pages was enabled, rerun the workflow
5. If it fails again, inspect the `build` and `deploy` jobs separately

If GitHub says Pages cannot be enabled:

- for free hosting, `Trhova.github.io` must remain public

## Common request mapping

- "update the bio" -> usually `data/profile.json`
- "fix the resources page" -> `app/resources/page.tsx`
- "fix writing links" -> `data/writing.json`
- "fix homepage text box / tags" -> `app/page.tsx`
- "add publication" -> `data/publications.json`
- "add a new guide" -> start with `data/guides.ts`, then `content/guides/`, then `content/guides/index.ts`
- "make site live again" -> inspect GitHub Actions, not just local build
