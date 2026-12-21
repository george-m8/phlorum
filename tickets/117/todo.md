# #117 tasks

Don't start until Greg agrees the approach in `plan.md` (comment on #117).

## Run 1: foundations (Checkpoint A)

- [ ] T1 Scaffold Astro + Tailwind v4 + sitemap + Fraunces; `npm run build` passes on an empty page.
- [ ] T2 `src/styles/theme.css` with the plan's palette and type tokens (contrast noted per token).
- [ ] T3 `src/data/business.ts` (NAP, rating, awards, accreditations, departments with areaServed, team), unverified facts marked `TODO(#117)`.
- [ ] T4 `src/lib/schema.ts` + `tests/schema.test.ts` (tests first).
- [ ] T5 `Base.astro` (meta, canonical, noindex, JSON-LD, demo banner, skip link), Header, Footer, Breadcrumbs.
- [ ] T6 Shared components: ProofBar, AwardsStrip, FactsBlock, FAQ, ServiceCard, AudienceCards, HowItWorks, CTA, PhotoCredit.
- [ ] T7 Home page with real copy. Screenshots 390/1440.

## Run 2: service structure

- [ ] T8 Content collections + zod schemas + `tests/content.test.ts`.
- [ ] T9 4 department hubs (each states its own service area).
- [ ] T10 5 service pages at their current URLs (answer-first, price from, season, licence holders, Q&A, local areas, CTA).
- [ ] T11 3 area pages and 3 service × area pages; `/not-in-demo/` page.

## Run 3: everything else

- [ ] T12 `/homeowners/` and `/developers/`.
- [ ] T13 3 guides (Article + author JSON-LD, dated).
- [ ] T14 About (team, awards and accreditations section, facts, history, offices), case studies index + 2.
- [ ] T15 Contact (demo form, free knotweed photo ID route), 404.
- [ ] T16 `llms.txt` endpoint, `robots.txt`, sitemap config.

## Run 4: images, checks, wrap-up (Checkpoint B)

- [ ] T17 Pick Unsplash photos from `117-countryside` contact sheets (or place them if already delivered); credits on page.
- [ ] T18 Drop in any client images that have arrived in `projects/phlorum/client-images/`.
- [ ] T19 `tests/dist.test.ts` + `npm run check:dist` (one H1, unique titles/descriptions, canonical, noindex, breadcrumbs, links resolve, img sizes, one phone number).
- [ ] T20 `astro check`, full test + build, screenshots of Home, a service and a service × area page; check against spec success criteria.
