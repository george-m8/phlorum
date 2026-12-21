# #117 progress

## Done

- Spec written (`spec.md`), based on the #116 review docs in `docs/`.
- Plan written (`plan.md`, `todo.md`): current URLs checked against phlorum.com's sitemap and kept, palette and type proposed, own-image list, Unsplash request `projects/phlorum/image-requests/117-countryside.json`.

## Placeholders

None yet.

## Open questions

1. **Phlorum's own images**: the agent can't download them from phlorum.com,
   and image-gen only does Unsplash or generated images. Default: George or
   Greg saves the ones we want (team, fieldwork, case study sites, award and
   accreditation logos) into `/Users/george/agent-box/projects/phlorum/client-images/`.
   The plan will list them. Until then, Unsplash countryside plus
   `TODO(#117)` placeholders for people and logos.
2. **Pitch scope**: about 25 pages (home, 4 department hubs, 5 services,
   3 areas, 3 service × area, 2 audience pages, 3 guides, about, case
   studies, contact). Default: this set. Say if it should be smaller
   (e.g. just home + one of each type).
3. **Unverified facts** (bat licence holder names, CIEEM membership,
   Hampshire coverage, founding year, prices not on their site): default
   is best reading, marked `TODO(#117): confirm with Phlorum`.
4. **Who the demo banner credits**: default "Concept redesign for Phlorum,
   not the live site", with the studio name left as `TODO(#117)`.
5. **Hosting the demo for the pitch**: out of scope (nothing goes live).
   Default: Greg shows it from a local build or screenshots.
6. **Approach sign-off (gate)**: Greg to agree `plan.md` (URLs, look,
   26 pages) before the build. Default: no build until a comment says go.
7. **Legacy slugs** like `/ecology/protected-species/amphibians-2/`: default
   keep them in the demo (no redirects needed); suggest cleaner slugs with
   301s as a later production step.
8. **Biodiversity net gain hub** at new `/biodiversity-net-gain/`: default
   yes, as its own department, with the current BNG page kept as the service.

## Answered

None yet.

## Next steps

- **Wait for Greg** to agree the approach in `plan.md` (or ask for changes).
- Then build run 1 (`todo.md`): scaffold, theme, business data, schema lib,
  layout, home page. Pick Unsplash photos once the contact sheets arrive.
- George or Greg: save Phlorum's own images (list in `plan.md` section 4)
  into `projects/phlorum/client-images/`.
