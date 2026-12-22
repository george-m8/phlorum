# #117 tasks

Greg agreed the plan; build started (run 1 done).

## Run 1: foundations (Checkpoint A)

- [x] T1 Scaffold Astro + Tailwind v4 + sitemap + Fraunces; `npm run build` passes on an empty page.
- [x] T2 `src/styles/theme.css` with the plan's palette and type tokens (contrast noted per token).
- [x] T3 `src/data/business.ts` (NAP, rating, awards, accreditations, departments with areaServed, team), unverified facts marked `TODO(#117)`.
- [x] T4 `src/lib/schema.ts` + `tests/schema.test.ts` (tests first).
- [x] T5 `Base.astro` (meta, canonical, noindex, JSON-LD, demo banner, skip link), Header, Footer, Breadcrumbs.
- [x] T6 Shared components: ProofBar, AwardsStrip, FactsBlock, FAQ, ServiceCard, AudienceCards, HowItWorks, CTA, PhotoCredit.
- [x] T7 Home page with real copy. Screenshots 390/1440.

## Run 2: service structure

- [x] T8 Content collections + zod schemas + `tests/content.test.ts`.
- [x] T9 4 department hubs (each states its own service area).
- [x] T10 5 service pages at their current URLs (answer-first, price from, season, licence holders, Q&A, local areas, CTA).
- [x] T11 3 area pages and 3 service × area pages; `/not-in-demo/` page.

## Run 3: everything else

- [x] T12 `/homeowners/` and `/developers/`.
- [x] T13 3 guides (Article + author JSON-LD, dated).
- [x] T14 About (team, awards and accreditations section, facts, history, offices), case studies index + 2.
- [x] T15 Contact (demo form, free knotweed photo ID route), 404.
- [x] T16 `llms.txt` endpoint, `robots.txt`, sitemap config.

## Run 4: images, checks, wrap-up (Checkpoint B)

- [x] T17 Pick Unsplash photos from `117-countryside` contact sheets (or place them if already delivered); credits on page.
- [x] T18 PCA Awards 2025 and ISO (9001/14001/45001, Lloyd's Register mark) logos placed; headshots left as placeholders (no named-person photos found).
- [x] T19 `tests/dist.test.ts` + `npm run check:dist` (one H1, unique titles/descriptions, canonical, noindex, breadcrumbs, links resolve, img sizes, one phone number).
- [x] T20 `astro check`, full test + build, screenshots of Home, a service and a service × area page; check against spec success criteria.
