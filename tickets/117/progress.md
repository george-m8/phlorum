# #117 progress

## Done

- Spec, plan (`spec.md`, `plan.md`, `todo.md`). Greg agreed the plan.
- Run 1 (T1–T7): Astro 7 + Tailwind v4 scaffold, theme tokens, `business.ts`,
  `schema.ts` + tests (5 pass), Base layout (noindex, canonical, JSON-LD, demo
  banner crediting ideanauts, skip link), Header (no-JS mobile menu), Footer,
  Breadcrumbs, ProofBar, AwardsStrip, FactsBlock, FAQ, CTA, home page.
  `npm test`, `npm run build`, `astro check` all clean.

## Placeholders

`git grep 'TODO(#117)'` lists them all. Main ones:

- `src/data/business.ts`: legal name, email, street address and postcode,
  founding year, ISO standards, team roles and bios, prices (`from: null`),
  CIEEM membership and bat licence holders (none claimed).
- `src/components/FactsBlock.astro`, home FAQ: coverage beyond Sussex, bat
  survey season wording.
- `AwardsStrip.astro`: text badges until real logos are copied from
  `projects/phlorum/client-images/` (T18).
- Home hero: gradient until an Unsplash photo is picked (T17).
- `CTA.astro`: "reply within one working day" needs confirming.

## Open questions

1. **Cleaner legacy slugs** (`/amphibians-2/` etc.): kept in the demo.
   George asked for a tidy-up ticket (301s and clean slugs for production).
   Not created yet: do it at wrap-up with `ticket-create`.
2. **Hosting**: George says Cloudflare (probably). Nothing deployed here.

## Answered

- Own images: in `projects/phlorum/client-images/` (use `images.json`; copy
  only the images used, resized).
- Scope 26 pages, banner credit "ideanauts.co.uk", BNG as own hub: yes.
- Unverified facts: leave out, leave space to add later, nothing untrue.

## Done, run 2 (T8-T11)

- One `pages` content collection (`src/content/pages/*.md`, schema in `src/lib/pageSchema.ts`) feeds one template `src/pages/[...slug].astro`: 4 department hubs, 5 services, 3 areas, 3 service x area pages, plus `/not-in-demo/`. Service and FAQPage JSON-LD per page. Tests, build and astro check pass.
- Area pages have no `/areas/` index, so the breadcrumb is Home > Area (no dead link).
- New placeholders: prices (`priceFrom` null), hero photo on these pages (T17), season wording and newt/knotweed timings are general guidance to confirm with Phlorum.

## Next steps

- Run 3 (T12-T16): homeowners, developers, guides, about, case studies, contact, 404, llms.txt, robots, sitemap config.
- Unsplash request `117-countryside` has 64 candidates and needs picking
  (T17), best done in run 4 so the photos land before the screenshots.

## Review feedback, run 1 (George)

- Logo: Phlorum's own logo (`public/phlorum-20-years-logo.svg`, white version in footer) now in header and footer.
- Nav: cut to Services (dropdown of the 4 departments), Homeowners, Developers, About, plus Get a quote. Phone moved to mobile menu and footer.
- Font: Fraunces (felt cafe-like) replaced by Public Sans, a plain sans.
- Images: 10 Unsplash picks written to `image-requests/117-countryside.json` (English/Dorset only; the bat and bird candidates were non-UK species, skipped). Client's own images (616 files) are placed at T18.

## Done, run 3 (T12-T16)

- Added `/homeowners/`, `/developers/`, `/about/`, `/contact-us/` (demo form, free knotweed photo ID field), `/404.html`, `/guides/` plus 3 guides (Article JSON-LD, author "Phlorum ecology team", dated 2026-12-22), `/case-studies/` plus 2 sample pages, `llms.txt`, `robots.txt` (Disallow all in the demo, production lines in comments), sitemap excludes `/not-in-demo/`.
- New placeholders: both case studies are sample layouts with no facts (`src/data/caseStudies.ts`); guide copy needs checking by Phlorum's ecologist (BNG August 2026 details especially); team headshots and client logos; ISO/CIEEM details.
- Guide author is the organisation, not a named person, so nobody is credited with words they didn't write.

## Done, run 4 part 1 (T19)

- `tests/dist.test.ts` and `npm run check:dist` (build + 9 checks: one H1, unique titles/descriptions, canonical, noindex, JSON-LD parses, internal links resolve, img alt/size, one phone number). All pass.
- Unsplash request `117-countryside` had status `error`: the bluebells pick id had a typo (`KlnXhZ58vFY` should be `KInXhZ58vFY`). Fixed; waiting for delivery.
- Still to do in run 4 part 2: T17 place photos, T18 client images, T20 final checks and screenshots.

## Run 4 notes

- T17 done: 10 Unsplash photos copied from `projects/phlorum/src/assets/photos/` (image-gen delivered them to the project folder, not the site) into `src/assets/photos/`. Home hero uses the South Downs track; service/area pages show a stable per-path photo with credit; footer lists all credits.
- T18 not done: `client-images/` has 616 files (awards logos, team headshots, job photos). Open TODOs: `AwardsStrip.astro` logos, `about.astro` headshots. Needs choosing from the contact sheets.
- T20 partly done: astro check 0 errors, 21 tests and check:dist pass; home screenshots retaken.

## Done, run 5 (T18, T20)

- AwardsStrip now shows the real PCA Awards 2025 Contractor of the Year logo and the ISO 9001/14001/45001 certified mark (`public/awards/`). Accreditation text updated to the three ISO standards.
- astro check 0 errors, 21 tests pass, check:dist passes (29 pages). Screenshots: service x area page and About.
- Still placeholders: team headshots (`about.astro`), developer client logos (permission needed), ISO certificate currency, prices, case study facts.
- Awards-night photos (PCA271125-*) and the Sustain award photo exist in client-images but weren't used (people's faces; ask Phlorum first).
