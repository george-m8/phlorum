# Spec: Phlorum redesign demo (#117)

## Objective

Build a static demo of a redesigned phlorum.com that we can show Phlorum
(ecology and environmental consultancy, Woodingdean, Brighton) to win the
build. The goal is **more customers through local SEO and GEO (AI answers)**;
a modern look is the means, not the goal.

The demo should show, on a small set of real pages, that the fixes in the
#116 SEO/GEO review are built in, not bolted on. It is a pitch, not a
replacement site: it needs to look finished on the pages it has, and it
doesn't need every page of the current site.

Source of truth for structure and copy: `docs/seo-geo-review.md`,
`docs/geo-phlorum-20261221.md` and `docs/blog-ideas.md` (from #116).

### Who it's for

- **Homeowners and self-builders**: just told by the council they need a
  bat survey or worried about knotweed. They want: do I need it, what does
  it cost, how fast, can you come to me.
- **Developers, architects, planning agents, public sector**: want
  capability, accreditations, track record, turnaround, BNG and air quality
  expertise.
- **AI assistants and Google**: need plain facts they can quote (who,
  where, licences, prices, guarantees) and clean structured data.

Every page has a clear path for both human audiences (see "Pages").

## Gate: Greg agrees the approach before building

The ticket says not to build until Greg agrees the approach. So:
spec (this run) → plan → **stop for Greg's review** → build. The plan run
ends with `next: review`, not `continue`, even in auto mode.

## Tech stack

- Astro (latest, static output to `dist/`), Tailwind CSS v4 via
  `@tailwindcss/vite`, TypeScript. Same stack as our other recent sites.
- Content in Astro content collections with zod schemas: `services`,
  `areas`, `guides`, `caseStudies`, plus `src/data/business.ts` as the one
  source of name/address/phone/rating/awards (NAP consistency).
- No client JS except small progressive islands if needed (mobile nav can
  be `<details>`). Pages work without JS.
- Self-hosted fonts (one variable font, `font-display: swap`).
- Images through `astro:assets` (`<Image>`/`<Picture>`) with explicit
  width/height, AVIF/WebP, responsive `srcset`.
- Vitest for schema/JSON-LD unit tests.

## Pages in the demo

URLs mirror the current site's service URLs where they exist (the review
says keep them); the plan run confirms the exact current slugs from
phlorum.com's sitemap.

1. **Home**: hero with local positioning ("Sussex and South East
   ecologists, based in Brighton"), proof bar in the first screen (5.0 from
   538 Google reviews, PCA Contractor of the Year 2025, 10-year knotweed
   guarantee, 23 years), two audience routes (homeowner / developer),
   department tiles with "from £" prices, three-step "How it works",
   areas covered, facts block, featured case study, FAQ.
2. **Department hubs** (4): Ecology; Japanese knotweed and invasive plants;
   Biodiversity net gain; Air quality, noise and odour. Each states its
   service area plainly (ecology/bats: Sussex, Surrey, Kent, Hampshire;
   knotweed: South East and London; air quality/odour/expert witness:
   national).
3. **Service pages** (about 5, real content rewritten from the current
   site): Bat surveys; Preliminary ecological appraisal; Great crested newt
   surveys; Japanese knotweed removal (free photo ID and 10-year guarantee
   near the top); BNG assessments (covers the 6 Aug 2026 changes). Each:
   one H1, answer-first intro, who it's for, price from, timescales and
   survey season, named licence holders, Q&A, local areas, CTA.
4. **Area pages** (3): Brighton & Hove, East Sussex, West Sussex. Real
   local detail (towns, local case studies, nearest office, free local
   knotweed survey), not a swapped town name. Surrey and Kent listed as
   covered and linked as "coming" in the demo.
5. **Service × area pages** (3), the ones the review shows competitors
   winning: "Bat surveys in Brighton & Hove", "Japanese knotweed removal in
   East Sussex", "Biodiversity net gain in East Sussex".
6. **Audience pages** (2): "For homeowners" and "For developers and
   planners", each routing to the relevant services, guides and proof.
7. **Guides** (3, from `blog-ideas.md`): "Do I need a bat survey for a loft
   conversion?", "BNG changes from August 2026 explained", "Ecology
   acronyms explained (PEA, PRA, BNG, GCN, EPS…)". Answer-first, dated,
   named author.
8. **About**: team with named experts and credentials (Dr Paul Beckett,
   Richard Schofield, bat licence holders), accreditations and awards
   page section, history, offices.
9. **Case studies**: index plus 1–2 local case studies.
10. **Contact**: one phone number, address, map link, form that works
    without JS (demo: posts nowhere, shows a notice), free knotweed photo ID
    route.
11. **Awards and accreditations**: a block reused site-wide, plus a
    section on About. Brag properly: logos, year, what it means.
12. 404 page.

## SEO and GEO requirements (from #116)

- One H1 per page, real heading order; no hidden "Page Content" heading.
- Unique `<title>` and meta description on every page; titles name the
  service and place.
- Canonical URLs, `sitemap.xml`, `robots.txt` (demo: `noindex` on every
  page and `Disallow: /` so the demo never competes with the real site;
  the production values are shown in a comment/README).
- JSON-LD from one helper fed by `business.ts`:
  `ProfessionalService`/`LocalBusiness` (real address, `areaServed` per
  department, not "United Kingdom"), `Service` on service pages,
  `FAQPage` on every Q&A, `BreadcrumbList` everywhere, `Article` with
  author on guides, `Person` for named experts. No self-serving
  `Product`/`Review` markup. Rating shown as text, not as review markup.
- `llms.txt` at the root: short plain summary of who, where, services,
  prices, guarantees, accreditations, contact, key URLs.
- A facts block (founded, areas, accreditations, awards, rating, free
  knotweed ID) on Home and About, in plain HTML.
- Visible breadcrumbs, internal links service ↔ area ↔ guide.
- Alt text that describes the picture.

## Performance and accessibility

- Lighthouse (lab, mobile) ≥ 95 performance, 100 SEO, ≥ 95 accessibility,
  CLS < 0.1 on Home and one service page.
- WCAG 2.2 AA colour contrast, keyboard navigation, visible focus, skip
  link.
- Total JS on a content page: none, or under 5 KB.

## Look

Modern, calm, credible: natural palette (chalk, downland green, deep
slate), generous whitespace, large real photography, strong typographic
hierarchy. Must feel like a serious consultancy to a developer and
approachable to a homeowner. The plan run proposes the palette and type
in `plan.md` for Greg to see before building.

## Images

- **Their own images first**: team photos, survey work, case study sites,
  award logos, accreditation logos from phlorum.com.
- **Weak images replaced with Unsplash**, English countryside only: East
  Sussex, South Downs, Dorset, Devon, nearby counties. Via
  `image-requests/117-*.json` in the project folder. Credits shown.
- Nothing pulled from the web by the agent directly (agent rules). Getting
  Phlorum's own images is an open question (see progress.md).

## Content rules

- Facts from the review and phlorum.com only. Anything we can't verify
  (licence holder names, CIEEM membership, prices not on their site,
  Hampshire coverage, founding year) is written as our best reading and
  marked `TODO(#117): confirm with Phlorum`.
- Rewrite, don't copy-paste their pages wholesale; keep their facts and
  voice.
- Demo banner on every page: "Concept redesign by [us] for Phlorum. Not the
  live site."

## Project structure

```
src/
  data/business.ts        NAP, rating, awards, accreditations, areas
  content/                services/, areas/, guides/, caseStudies/ (md/mdx + zod)
  components/             ProofBar, AwardsStrip, FactsBlock, FAQ, Breadcrumbs, ServiceCard, CTA…
  layouts/Base.astro      head, SEO meta, JSON-LD, demo banner
  lib/schema.ts           JSON-LD builders (unit tested)
  pages/                  routes; dynamic [service]/[area] where useful
  assets/                 images (own + Unsplash)
public/                   llms.txt, robots.txt, fonts, favicons
tests/                    vitest
tickets/117/              spec, plan, todo, progress, screenshots
```

## Commands

```
npm install
npm test            # vitest
npx astro check
npm run build       # -> dist/
ticket-screenshot dist
```

## Testing strategy

- Vitest: JSON-LD builders output valid shapes (areaServed, FAQPage,
  no Product/Review), content schemas reject missing title/description.
- Build check script (or test over `dist/`): every page has exactly one
  H1, a unique title and meta description, a canonical, breadcrumbs JSON-LD;
  internal links resolve.
- `astro check` clean. Screenshots at 390 and 1440 px of Home, a service
  page and a service × area page.

## Boundaries

- **Always**: keep every fact consistent with `business.ts`; mark
  unverified claims `TODO(#117)`; noindex the demo.
- **Ask first (via progress.md)**: adding pages beyond this list, changing
  current service URLs, any copy that makes a promise (guarantees, prices)
  not on their current site.
- **Never**: deploy or make anything live, contact Phlorum, copy competitor
  copy, scrape images ourselves.

## Success criteria

- The pages listed above build to static `dist/` and pass the tests and
  checks above.
- Each #116 finding the demo can show is visibly fixed: one H1, proof bar
  with awards at the top, one phone number, local positioning, area and
  service × area pages, schema without self-reviews, FAQ markup, facts
  block, llms.txt, no layout shift, sharp responsive images.
- Both audiences have an obvious route from the homepage.
- Greg can click through it and pitch it without explaining gaps.

## Open questions

Tracked in `progress.md`.
