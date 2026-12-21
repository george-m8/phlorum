# Plan: Phlorum redesign demo (#117)

Spec: `spec.md`. Findings: `docs/seo-geo-review.md`, `docs/geo-phlorum-20261221.md`,
`docs/blog-ideas.md` (#116).

**Gate:** the ticket says don't build until Greg agrees the approach. This plan
is that approach. The build starts when Greg says go (or asks for changes) on
the ticket.

## 1. URLs: keep the current ones

Checked against `https://www.phlorum.com/page-sitemap.xml` on 2026-12-21
(74 pages, WordPress + Rank Math). The demo keeps every current URL it
rebuilds, so the redesign could go live with no redirects for these pages.

| Demo page | URL | Current page? |
|---|---|---|
| Home | `/` | yes |
| Ecology hub | `/ecology/` | yes |
| Japanese knotweed hub | `/japanese-knotweed/` | yes |
| Air quality, noise and odour hub | `/air-quality/` | yes |
| Biodiversity net gain hub | `/biodiversity-net-gain/` | **new** (BNG is buried under ecology surveys today) |
| Bat surveys | `/ecology/protected-species/bats/` | yes |
| Preliminary ecological appraisal | `/ecology/surveys/` | yes (its H1 is "Ecology Surveys & Preliminary Ecological Appraisals") |
| Great crested newt surveys | `/ecology/protected-species/amphibians-2/` | yes (ugly slug kept; see open question 7) |
| Japanese knotweed removal | `/japanese-knotweed/removal/` | yes |
| BNG assessments | `/ecology/surveys/biodiversity-net-gain-surveys/` | yes |
| Area: Brighton & Hove | `/areas/brighton-and-hove/` | new |
| Area: East Sussex | `/areas/east-sussex/` | new |
| Area: West Sussex | `/areas/west-sussex/` | new |
| Bat surveys in Brighton & Hove | `/areas/brighton-and-hove/bat-surveys/` | new |
| Japanese knotweed removal in East Sussex | `/areas/east-sussex/japanese-knotweed-removal/` | new |
| BNG in East Sussex | `/areas/east-sussex/biodiversity-net-gain/` | new |
| For homeowners | `/homeowners/` | new |
| For developers and planners | `/developers/` | new |
| Guide: bat survey for a loft conversion | `/guides/bat-survey-loft-conversion/` | new |
| Guide: BNG changes from August 2026 | `/guides/bng-changes-august-2026/` | new |
| Guide: ecology acronyms explained | `/guides/ecology-acronyms-explained/` | new |
| About (team, awards, accreditations, facts) | `/about/` | yes |
| Case studies index | `/case-studies/` | yes |
| Case study ×2 | `/case-studies/<slug>/` | new slugs, local jobs |
| Contact | `/contact-us/` | yes |
| 404 | `/404.html` | — |

Total: 26 pages. Links to current pages we don't rebuild (e.g. badgers,
odour, `/environmental/`) go to a small "Not in this demo" note page
(`/not-in-demo/`, noindexed) rather than 404, so Greg can click anywhere.

Service × area pages live under the area (`/areas/<area>/<service>/`) so the
breadcrumb reads Home › Areas › East Sussex › Japanese knotweed removal.

## 2. Look (for Greg to agree)

**Feel:** chalk downland on a clear day. Light, calm, lots of air, large
landscape photos, crisp type. Serious enough for a developer, friendly for a
homeowner. Rounded but not bubbly (6px radius), thin rules, no gradients or
glassy effects.

**Palette** (tokens in `src/styles/theme.css` `@theme`; contrast checked in
the build and noted beside each token):

| Token | Hex | Use |
|---|---|---|
| `chalk` | `#F7F4EC` | page background |
| `paper` | `#FFFFFF` | cards |
| `slate` | `#1D2A2E` | body text, footer bg (≈14:1 on chalk) |
| `downland` | `#2E5E3E` | primary: buttons, links, headings accent (≈7:1 on chalk) |
| `downland-deep` | `#1F4229` | hover, hero overlay |
| `flint` | `#5E6B6E` | secondary text (≥ 4.5:1 on chalk) |
| `gorse` | `#E2B13C` | highlights only: rating stars, award ribbons, focus ring on dark. Never text on light |
| `sky` | `#DCE8EC` | soft section backgrounds |

**Type:** one self-hosted variable font, **Fraunces** (soft serif, via
`@fontsource-variable/fraunces`, latin subset, `font-display: swap`) for
headings and the proof numbers; **system UI sans** for body text (no
download, fast, readable). Scale: 1.25 ratio, body 18px, H1 clamp 40–64px.

**Components:** sticky slim header with the one phone number (01273 307167)
and "Get a quote"; proof bar under the hero (★ 5.0 · 538 Google reviews ·
PCA Contractor of the Year 2025 · 10-year knotweed guarantee · 23 years);
two big audience cards ("I'm a homeowner" / "I'm a developer or planner");
department tiles with "From £"; three-step How it works; awards strip with
logos; facts block (a plain `<dl>`); FAQ as `<details>`; breadcrumbs;
area chips; CTA band with a landscape photo; footer with NAP, areas, links.
Demo banner fixed at the top of every page.

## 3. Architecture

- Astro (latest) static, `@tailwindcss/vite` (Tailwind v4), TypeScript strict.
- `src/data/business.ts`: name, address (Woodingdean, Brighton), phone, email,
  rating (5.0 / 538), founded, awards, accreditations, departments with
  `areaServed`, team. Every page and JSON-LD block reads from it.
- Content collections (`src/content.config.ts`, zod): `services`, `areas`,
  `areaServices`, `guides`, `caseStudies`, `departments`. Markdown files with
  frontmatter for title, description, H1, intro, priceFrom, season, faqs,
  related links, image.
- `src/lib/schema.ts`: pure functions building JSON-LD (`organisation`,
  `service`, `faqPage`, `breadcrumbs`, `article`, `person`). Unit tested.
- `src/layouts/Base.astro`: head (title, description, canonical,
  `noindex,nofollow`, OG), JSON-LD, demo banner, header, footer, skip link.
- Pages: static routes for one-offs, `[...slug].astro` per collection where
  the URLs need nesting (services keep their legacy paths via a `path`
  frontmatter field).
- `public/`: `robots.txt` (`Disallow: /`, production version in a comment),
  `llms.txt` generated at build from `business.ts` via an endpoint
  (`src/pages/llms.txt.ts`), favicons. Sitemap via `@astrojs/sitemap`.
- `site` in `astro.config` set to `https://www.phlorum.com` so canonicals
  show the production URLs (pages are still noindex).
- Contact form: plain HTML with no `action` endpoint; a notice under the
  button says "Demo: this form doesn't send". No JS.
- Mobile nav: `<details>`/`<summary>`. Zero client JS on all pages.

## 4. Images

**Phlorum's own (George or Greg to save):** the agent can't download them,
so these need saving by hand into
`/Users/george/agent-box/projects/phlorum/client-images/` (any names; the
build copies the ones that arrive into `src/assets/client/`). From
`https://www.phlorum.com/wp-content/uploads/`:

- Team: `2023/09/PB_Head_rnd2.jpg` (Dr Paul Beckett),
  `2023/09/RS_Head_rnd2.jpg` (Richard Schofield), plus any bat licence
  holder photos they'll give us.
- Award and accreditation logos (ideally SVG or large PNG from Phlorum):
  `2026/01/pca-logo.webp` (PCA), `2022/01/phlorum-iso.png` (ISO),
  `2022/12/trust-mark-2022.png` (PCA Trust Mark),
  `2018/04/enviroment_energy-awards_logo-or8-1.png`,
  `2018/04/expert_witness_logo-or8-1.png`,
  `2018/04/green_growth_logo-or8-1.png`, `2018/04/river_logo-or8-1.png`,
  `2018/04/sustain_logo-or8-1.png`, `2021/01/review-logo-1.png`.
- Logo: the Phlorum wordmark (an SVG from them is best) and
  `2023/07/phl-icon_1.webp`.
- Fieldwork / case study: `2020/03/image-2-after.jpg`,
  `2020/02/Knotweed-river-scaled-1.jpg`, `2018/03/japanese-knotweed-3-1.jpg`,
  `2022/09/Greater-Horseshoe.jpg` (check licence: the 2018 one is a
  Dreamstime stock image), plus any real job photos for the two case
  studies.
- Client logos (developers page "trusted by"): `2018/01/*_logo-1.png`
  (Wates, Costain, Savills, Knight Frank, Gleeson, BAM, AECOM, Environment
  Agency, Eastbourne Council…).

Until they arrive: text-only award badges styled as ribbons, initials
avatars, all marked `TODO(#117)`.

**Unsplash (requested this run):**
`projects/phlorum/image-requests/117-countryside.json`, landing in
`src/assets/photos/`. English countryside only: South Downs, Seven Sisters,
Sussex Weald, Dorset, Devon, plus pond, hedgerow, meadow, bats and newts.
Next build run picks from the contact sheets. Credits shown under each photo
and on a credits list in the footer.

## 5. Testing and checks

- Vitest: `tests/schema.test.ts` (JSON-LD builders: `areaServed` per
  department, never "United Kingdom"; FAQPage shape; no `Product`/`Review`/
  `AggregateRating` anywhere), `tests/content.test.ts` (schemas reject a
  missing title/description).
- `tests/dist.test.ts` (runs after build, `npm run check:dist`): every HTML
  file in `dist/` has exactly one `<h1>`, a unique `<title>` and meta
  description, a canonical, `noindex`, a BreadcrumbList; every internal
  `href` resolves to a file in `dist/`; only one phone number appears.
- `npx astro check` clean.
- Screenshots (`ticket-screenshot dist`) of Home, a service page and a
  service × area page at 390 and 1440 px.
- Lighthouse isn't available in the sandbox; perf is checked by
  construction (no JS, sized images, one font) and the dist test checks
  every `<img>` has width and height.

## Commands

```
npm create astro@latest . -- --template minimal --typescript strict --no-git --install --yes
npm install @tailwindcss/vite tailwindcss @astrojs/sitemap @fontsource-variable/fraunces
npm install -D vitest @astrojs/check typescript
npm test
npx astro check
npm run build
npm run check:dist
ticket-screenshot dist
```

## Build order and checkpoints

The build runs in about four runs (see `todo.md`). In auto mode it carries
on between them; the checkpoints are where screenshots go on the ticket.

1. Scaffold, theme, `business.ts`, schema lib + tests, Base layout. **Checkpoint A:** home page with real copy, screenshots.
2. Service, department, area and service × area pages, content.
3. Audience, guides, about, case studies, contact, 404, llms.txt, robots, sitemap.
4. Photos in, dist checks, polish, screenshots. **Checkpoint B:** wrap up, review.

## Risks

- Their own images may never arrive: the design must still look finished
  with Unsplash + text badges.
- Copy volume (26 pages) is the main cost; service pages are rewritten from
  their current pages, kept tight (600–900 words).
- `amphibians-2` and other legacy slugs look odd in a pitch: kept for SEO,
  explained in a pitch note.
