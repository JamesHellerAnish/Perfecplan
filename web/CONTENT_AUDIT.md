# Content Audit — Page Categories Ranked by Landing Probability

**Created:** 2026-08-14
**Status:** Audit only — no content changes made yet
**Companion doc:** [DESIGN3_PORT_SUMMARY.md](DESIGN3_PORT_SUMMARY.md)

---

## Method

Word counts are **measured from the prerendered HTML in `.next/server/app`**, not estimated from source.
Nav/footer chrome is stripped so numbers reflect page-unique body text only. The boilerplate percentage
is computed by diffing two sibling pages of the same template at sentence level — text present in both
is boilerplate.

Ranking = **total landing probability** = (page count) × (per-page query volume) × (commercial intent).
A 15-page category targeting "wedding cost delhi" outranks a 30-page category targeting theme names.

---

## Measured baseline

| Route family | Pages | Words | Unique | Boilerplate | Images | Priority |
|---|---:|---:|---:|---:|:---:|:---:|
| `services/[slug]/[location]` | 4,925 | 725 | 478 | 34% | ❌ none | **P1** |
| `wedding-planner-in/[location]` | 197 | 636 | 477 | 25% | ❌ none | **P2** |
| `cost-guide/[slug]` | 15 | 409 | 205 | **50%** | ❌ none | **P3** |
| `wedding-themes/[theme]` | 30 | 389 | 319 | 18% | ❌ none | **P4** |
| `guides/[slug]` | 20 | **260** | **146** | 44% | ❌ none | **P5** |
| `services/[slug]` | 25 | 635 | 424 | 33% | ❌ none | **P6** |
| `venues/[slug]` | 2 | **210** | — | — | ⚠️ 1 of 2 empty | **P7** |
| home | 1 | 933 | — | — | ✅ yes | — |

**Cross-cutting finding: not one SEO page renders a single content image.** Every image on the site
lives on the home page. For a wedding/decor business this is the largest single missed opportunity —
it forfeits image search entirely and depresses dwell time across all 5,229 pages.

---

## P1 — `services/[slug]/[location]` · 4,925 pages · 95% of the site

Highest total landing probability by an order of magnitude. Long-tail commercial intent
("wedding planner in dwarka", "birthday planner in noida sector 62").

**Problem:** the location is a *string substitution*, not knowledge. The Dwarka page states nothing
true about Dwarka that the Udaipur page doesn't also state about Udaipur. At 4,925 pages this is where
thin-content risk concentrates — it is the whole site, statistically.

**Recommendations, highest leverage first:**

1. **Add a location intelligence layer** to `LocationConfig` — 4–6 fields, and all 4,925 pages gain
   substance at once:
   - `priceIndex` (e.g. South Delhi 1.3, Ghaziabad 0.7) → drives a real per-location price band
   - `venueTypes` (farmhouses / banquet halls / resorts typical to that area)
   - `landmarks` (2–3 named localities or venue clusters)
   - `bestSeason`, `travelNote` (for destinations)
2. **Per-page price band table** — cost-guide tier data × `priceIndex`. "Cost" is the dominant
   modifier in wedding queries and this category currently answers it nowhere.
3. **Service-relevant imagery** — decor/venue shots keyed to the service, with descriptive alt text.
4. **Cross-link into cost-guides and themes**, not just sibling services/locations. The mesh currently
   only links sideways within its own family.
5. Replace the five identical "Why Hire Perfecplan" bullets with copy that varies by
   `region` / `isDestination`.

---

## P2 — `wedding-planner-in/[location]` · 197 pages

Lower page count than P1 but targets the **highest-volume head terms** ("wedding planner in gurgaon").
Per-page traffic potential is the best on the site.

- The services list is **hardcoded HTML, identical on all 197 pages** — it doesn't even read the
  `SERVICES` array. Make it data-driven and vary emphasis by region.
- Add a local venue landscape section (what venue types that area actually offers).
- Add the location price band (same `priceIndex` work as P1 — one dataset serves both).
- Surface real venues when the location matches one.

---

## P3 — `cost-guide/[slug]` · 15 pages · highest value per page

Small category, outsized value. "Wedding cost delhi", "catering cost per plate" are high-volume,
high-intent, and convert. **Worst boilerplate ratio on the site at 50%** — the seven "Factors That
Affect Cost" bullets are byte-identical across all 15 pages.

- **Itemised budget breakdown** — venue / catering / decor / photography / entertainment as % of total.
  This is the format that wins featured snippets for cost queries.
- **Worked sample budgets** at 100 / 300 / 500 guests with line items.
- **Interactive cost calculator** — strong engagement signal and a natural link magnet.
- **Location price variance table** — you have 197 locations; showing cost by area is unique content
  no competitor can trivially copy.
- Seasonal variance (Oct–Feb premium is already mentioned but not quantified per event type).
- A "hidden costs / what's not included" section — high trust value.
- Make the factors list event-type specific.

---

## P4 — `wedding-themes/[theme]` · 30 pages · *(your example)*

Visual/inspiration intent — these compete with Pinterest and should be image-led. Currently the most
visually starved category relative to what searchers want.

**Colour palette — currently rendered as a comma-joined sentence:**

```
The signature colours for this theme: Gold, Maroon, Red
```

`ThemeConfig.colors` is `string[]` of colour *names*, so swatches are impossible without a data change.

- **Change `colors` to `{ name: string; hex: string }[]`** and render visual swatch chips. 30 themes ×
  3 colours = 90 hex values to author — small, one-time.
- **Add a decor image gallery per theme** — mandap, entrance, table setting, lighting. Requires a
  `images: string[]` field on `ThemeConfig`. Existing `/assets/gallery/*` covers some themes; the rest
  need sourcing.
- **Decor element checklist** per theme (mandap style, floral varieties, lighting, tableware,
  entertainment) — replaces the generic seven-item package list that is identical on all 30.
- **Budget band + best-suited venues + best season** for each theme.
- Cross-link theme → service ("book this theme for your sangeet") and theme → location.
- Add `ImageObject` schema once images exist.

---

## P5 — `guides/[slug]` · 20 pages · ⚠️ **most serious defect on the site**

Thinnest unique content (146 words) — but the real problem is worse than thinness.

**The titles promise listicles the pages do not contain.**

| Title promises | Page actually contains |
|---|---|
| "25 Best Sangeet Performance Ideas" | 1 paragraph, 0 numbered ideas |
| "Top 15 Wedding Decor Trends for 2026" | 1 paragraph, 0 trends listed |
| "15 Smart Tips to Save Money" | 1 paragraph, 0 tips listed |
| "Complete Indian Wedding Planning Checklist" | 1 paragraph, 0 checklist items |

`GuideConfig.content` is a single ~40-word string. The rest of every guide page is two paragraphs of
boilerplate ("Why Trust Perfecplan's Advice?") identical across all 20.

This is a **title/content mismatch**, not merely thin content — the class of page that gets
demoted and that users bounce from immediately. Search intent here is informational and high-volume
("mehendi designs 2026"), so the traffic upside is real, but only if the content exists.

- **Expand the data model** — `sections: { heading, body }[]` or `items: string[]` — and write the
  actual lists. 20 pages is a tractable amount of real writing.
- Failing that, **retitle to match reality** — but that surrenders the query match, so writing the
  content is the better trade.
- Add table of contents, `Article` / `HowTo` schema, author byline and `dateModified` (E-E-A-T signals
  that are absent site-wide).

---

## P6 — `services/[slug]` · 25 pages

Solid at 635 words, but "Why Choose Perfecplan" (6 bullets) and "What's Included" (8 bullets) are
identical across all 25 services — a third of each page.

- Per-service process timeline, pricing band, and imagery.
- Differentiate the inclusions list per service (a mehendi package ≠ a corporate package).

---

## P7 — `venues/[slug]` · 2 pages · thinnest, but best conversion intent

210 words. **`crystal-farms` has `images: []`** while nine `.webp` files for it already sit in
`public/assets/farmhouse/farmhouse_crystal_farms/` — an unforced error, fixable in one line.

- Populate the Crystal Farms gallery.
- Add capacity detail, pricing, amenities depth, and a map embed.
- Add `EventVenue` / `Place` schema with geo coordinates — venue queries trigger local packs.
- **Two venues is an underbuilt category.** Venue-intent queries ("farmhouse for wedding in chattarpur")
  convert better than almost anything else on the site. `venues.ts` already defines a `VenueTypeConfig`
  for exactly this and it appears unused.

---

## Cross-cutting gaps

| Gap | Affects | Note |
|---|---|---|
| Zero content images | all 5,228 SEO pages | biggest single miss |
| No `Article` / `HowTo` schema | guides, cost-guides | only FAQPage/Service/LocalBusiness exist today |
| No author, no `dateModified` | all | E-E-A-T signal absent |
| Hub pages not audited | `/services`, `/guides`, `/venues`, `/wedding-themes`, `/cost-guide`, `/wedding-planner-in` | index pages — check they aren't bare link lists |
| Duplicate brand in `<title>` | ~5,150 pages | pre-existing, see DESIGN3_PORT_SUMMARY.md §2b |

---

## Suggested sequencing

Ordered by (impact × pages affected) ÷ effort:

| # | Action | Pages moved | Effort |
|---|---|---:|---|
| 1 | Location intelligence layer + price bands | **5,122** | medium |
| 2 | Rewrite guides with real list content | 20 | high (writing) |
| 3 | Theme colour swatches + decor galleries | 30 | low–medium |
| 4 | Cost-guide breakdowns + calculator | 15 | medium |
| 5 | Content images across SEO templates | 5,228 | medium (sourcing) |
| 6 | De-boilerplate service pages | 25 | low |
| 7 | Fix Crystal Farms gallery + venue schema | 2 | trivial |
| 8 | Expand venue category | new | medium |

Item 1 touches the most pages for the least work because one dataset feeds both P1 and P2.
Item 7 is a five-minute fix and should be done regardless.

**All changes are additive — none touch `generateStaticParams`, `generateMetadata`, canonicals, or the
internal-link mesh. The SEO invariants in DESIGN3_PORT_SUMMARY.md §1 hold throughout.**
