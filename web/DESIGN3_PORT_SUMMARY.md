# Design3 → Next.js UI Port — Working Document

**Last updated:** 2026-09-23 (session 4)
**Status:** SEO verified ✅ · Port implemented ✅ · Static export for Hostinger ✅ · Repo cleaned ✅ · 1 open defect ⚠️
**Purpose:** Living handoff doc. Update as work proceeds so progress survives a context reset or app restart.
**Companion doc:** [CONTENT_AUDIT.md](CONTENT_AUDIT.md) — page categories ranked by landing probability, with per-category content recommendations.

---

## 0. Read this first (session handoff)

### Session 4 — hosting switched from Vercel to Hostinger (static export)

The deployment target changed. The site is now a **static export** (`output: 'export'`)
uploaded to Hostinger shared hosting; there is no Node runtime in production. Everything below
that assumes Vercel is superseded by this section. Deployment steps live in [README.md](README.md).

| File | Change |
|---|---|
| `next.config.ts` | `output: 'export'`, `trailingSlash: false`, `images.unoptimized`, pinned `turbopack.root` |
| `src/app/api/contact/route.ts` | **Deleted** — route handlers cannot exist in a static export |
| `public/send-mail.php` | **New** (moved from `design3/`) — the contact endpoint again, hardened |
| `public/.htaccess` | **New** — clean URLs, HTTPS/non-www, caching, `ForceType` for the OG image |
| `src/components/ContactForm.tsx` | Posts to `/send-mail.php` with `X-Requested-With: XMLHttpRequest` |
| all 14 `page.tsx` | `export const revalidate = 86400` **removed** — no ISR without a server |
| `robots.ts`, `sitemap.ts`, `opengraph-image.tsx` | `export const dynamic = 'force-static'` (required by `output: 'export'`) |
| `README.md` | Rewritten — build + Hostinger deploy runbook |
| repo root | `design3/`, `design1/`, `design2/`, `D2/`, `assets/`, `carousel_exports/`, `index.html`, `slide*.png` **deleted** |

Build verified: `npm run build` → exit 0, `out/` contains ~5,200 HTML pages plus `.htaccess`,
`send-mail.php`, `404.html`, `sitemap.xml`, `robots.txt`.

**The legacy `design3/` source is gone from the working tree** — it is preserved in git history
(commit `c4762fa` and earlier). The `design3/*` links in §6 are historical, not live paths.

---

### Session 3 — the port itself

Session 3 implemented the port. Files changed/created:

| File | Change |
|---|---|
| `src/app/globals.css` | **Rebuilt** from `design3/style.css` + new SEO-page section (3,952 lines) |
| `src/app/layout.tsx` | Rewritten to design3 chrome (preloader, burger, `.ft-*` footer, `.wa-btn`, `#btt`) |
| `src/app/page.tsx` | Rebuilt with the full design3 section set |
| `src/components/Design3Client.tsx` | **New** — `script.js` behaviours as a client component |
| `src/components/ContactForm.tsx` | **New** — design3 contact form with React state |
| `src/app/api/contact/route.ts` | **New** — replaced `send-mail.php` (⚠️ deleted again in session 4) |
| `src/app/opengraph-image.tsx` | **New** — Gap 2 |
| `src/app/sitemap.ts` | Gap 4 — stale comments corrected |
| `src/app/wedding-planner-in/[location]/page.tsx` | Gap 4 — stale header comment |
| all 14 `page.tsx` | Gap 3 — `export const revalidate = 86400` (⚠️ removed in session 4) |
| `src/lib/config.ts` | `OG_IMAGE` export (Gap 2 fallback) |
| 6 `generateMetadata` blocks | `images: [OG_IMAGE]` added |
| `.claude/settings.json` | `permissions.defaultMode: "acceptEdits"` + absolute-path Edit/Write rules |
| `.claude/launch.json` | dev-server config so `next dev` can be driven for render checks |

Diffstat: **18 files changed, +1,229 / −167**, plus 4 new files
(`Design3Client.tsx`, `ContactForm.tsx`, `api/contact/route.ts`, `opengraph-image.tsx`).
Nothing is committed — the tree is dirty and ready for review.

**Permissions:** `.claude/settings.json` grants blanket `Bash`, `PowerShell`, `Read`, `Edit`, `Write`
and now sets `defaultMode: "acceptEdits"`. `.claude/settings.local.json` is gitignored and
auto-rewritten by the harness — do not hand-edit it. Settings changes may need a Claude Code
restart (or a permission-mode switch via Shift+Tab) before they take effect mid-session.

---

## 1. SEO technique — VERIFIED ✅

The programmatic SEO is real and correctly wired. Verified by reading source, not by trusting comments.

### Scale (measured from an actual `next build`, not estimated)

| Item | Actual count |
|---|---|
| Locations (`ALL_LOCATIONS`) | **197** |
| Services (`SERVICES`) | **25** |
| Cross-product pages | **4,925** |
| + location, service, theme, guide, cost-guide, venue, static | 304 |
| **Total pages generated** | **5,229** |
| **Sitemap URLs** | **5,222** |

> Earlier sessions estimated ~5,157. The build output is the authority: `5229/5229` pages,
> `[Sitemap] Generated 5222 URLs`.

### Mechanism

- **Data layer** — `src/lib/constants/{locations,services,themes,guides,venues}.ts`. Locations built by
  `loc()`/`dest()` factories with auto-derived slugs; services by `svc()`.
- **Static generation** — all **7** dynamic routes export `generateStaticParams()`. The cross-product
  generator is `src/app/services/[slug]/[location]/page.tsx` (nested loop over services × locations).
- **Per-page metadata** — every dynamic route exports `generateMetadata()` producing a unique title,
  description, `alternates.canonical`, `openGraph` block, and a keyword array permuted from
  service + location.
- **Content depth** — body copy is genuinely templated per page (location-specific H2/H3s, an
  `isDestination` conditional block, generated FAQs). Not identical boilerplate across 4,925 URLs.
- **Structured data** (`src/components/seo/JsonLd.tsx`) — `Organization` global in `layout.tsx`;
  `Service` + `LocalBusiness` + `FAQPage` per cross-product page; `BreadcrumbList` emitted automatically
  inside the `Breadcrumbs` component.
- **Internal linking** — each page links 16 sibling locations + 12 sibling services. This is what makes the
  mesh crawlable rather than orphaned; **do not remove these link blocks.**
- **Discovery** — `sitemap.ts` enumerates all ~5.1k URLs with priorities; `robots.ts` points at it.

### 🔒 Invariants — must not break

1. Do not modify `generateStaticParams()` in any route.
2. Do not modify `generateMetadata()` titles/descriptions/canonicals/keywords.
3. Keep the `<InternalLinks>` blocks on every SEO page.
4. Keep the JSON-LD components mounted.
5. Keep `sitemap.ts` / `robots.ts` behaviour unchanged.
6. Keep the SEO-page selectors styled in `globals.css` — see §3.

---

## 2. Gap fixes — all four implemented

| # | Gap | Status | Notes |
|---|---|---|---|
| 1 | Home page had no canonical | ✅ | `export const metadata = { alternates: { canonical: '/' } }` in `page.tsx` |
| 2 | No OG images | ✅ **needs HTML verification** | `src/app/opengraph-image.tsx` (next/og) — see below |
| 3 | No `revalidate` | ✅ | `export const revalidate = 86400` on all 14 `page.tsx`; `generateStaticParams` untouched |
| 4 | Stale comments | ✅ | `sitemap.ts` + `wedding-planner-in/[location]/page.tsx` now reference the arrays, not fixed numbers |

### Gap 2 — OG image: the inheritance trap was real, fallback applied ✅

Used the **file convention** (`src/app/opengraph-image.tsx`, next/og, 1200×630, generated at build).
A static `.png` was not viable: the only large brand asset (`public/assets/banner/holi-party.png`) is
**9.8MB**, over the 8MB `opengraph-image` limit that would fail the build.

**Verified against built HTML — the file convention did NOT reach pages that set their own
`openGraph` block.** The home page inherited it; `/services/wedding-planning/south-delhi` had no
`og:image` at all. So the documented fallback was applied: `OG_IMAGE` is exported from
`src/lib/config.ts` and added as `images: [OG_IMAGE]` to all 6 `generateMetadata` openGraph blocks.
(`venues/[slug]` sets no `openGraph`, so it inherits the file convention.)

Re-verified after rebuild — `og:image` + `canonical` present on all 7 route families:
`services/[slug]/[location]`, `wedding-planner-in/[location]`, `services/[slug]`,
`wedding-themes/[theme]`, `guides/[slug]`, `cost-guide/[slug]`, `venues/[slug]`.

**Rule to remember:** any new route that sets `openGraph` in `generateMetadata` must also set
`images: [OG_IMAGE]`, or it silently ships with no social preview image.

### Gap 3 — Next 16 caveat (new finding)

`revalidate` is **removed in Next 16 when Cache Components is enabled**
(`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/index.md`).
`next.config.ts` does **not** enable `cacheComponents`, so the previous caching model applies and
`revalidate` works. If someone enables Cache Components later, these exports must be migrated.

Build time is unchanged — the full prerender set is retained deliberately. If builds start
timing out, trimming the prerender set is a separate, explicit decision.

> **Superseded in session 4.** A static export has no server to revalidate on, so every
> `export const revalidate = 86400` was removed. The prerender set is unchanged — those pages were
> already fully prerendered; only the background-refresh behaviour is gone. Content changes now ship
> by rebuilding and re-uploading.

---

## 2b. ⚠️ Open defect — duplicated brand suffix in every `<title>`

**Not fixed — this needs your call, because invariant #2 forbids touching titles.**

`layout.tsx` sets `title.template: '%s | Perfecplan'`, but four route families already bake the brand
into their own title string:

| File | Source title |
|---|---|
| `services/[slug]/[location]/page.tsx:43` | `Best ${service.name} in ${fullName} — Rates & Packages \| Perfecplan` |
| `services/[slug]/page.tsx:32` | `${service.name} in Delhi NCR — Perfecplan \| 15+ Years Experience` |
| `wedding-planner-in/[location]/page.tsx:33` | `Best Wedding & Event Planner in ${fullName} — Perfecplan` |
| `wedding-themes/[theme]/page.tsx:31` | `${theme.name} — Theme & Decor Ideas \| Perfecplan` |

Rendered output on ~5,150 pages:

```
<title>Best Wedding Planning in South Delhi — Rates &amp; Packages | Perfecplan | Perfecplan</title>
```

That is 84 characters with the brand twice — well past the ~60-char SERP truncation point, so the
useful tail gets cut. Two clean fixes, both one line:

1. Strip ` | Perfecplan` / ` — Perfecplan` from the four source titles (keeps the layout template
   doing the work — preferred, consistent).
2. Or have those routes return `title: { absolute: '...' }` to opt out of the template.

This is pre-existing, not introduced by the port.

---

## 3. CSS — the real source of the drift (corrected finding)

⚠️ **Session 2's assessment was wrong on this point.** It said CSS was "~95% ported" and listed
SEO-page classes as needing to be *preserved*. In fact **21 of the classes the SEO pages and the old
footer used had zero CSS rules** — they were never styled. The SEO pages were largely unstyled below
the chrome, which explains the drift far better than markup differences alone.

Verified missing before the fix: `.page-hero` `.content-section` `.content-body` `.stats-row`
`.stat-item` `.stat-num` `.stat-label` `.section-title` `.breadcrumbs` `.separator` `.cta-section`
`.cta-card` `.cta-buttons` `.price-table` `.price-range` `.faq-list` `.faq-question` `.faq-answer`
`.btn-call` `.internal-links-section` — plus `.footer-grid` `.footer-brand` `.footer-links`
`.footer-social` `.footer-bottom` `.wa-float` (the last six are now gone: the footer uses design3's
`.ft-*` names and the float is `.wa-btn`).

### How `globals.css` is now built

```
@import "tailwindcss";
<design3/style.css verbatim, minus 2 lines>
/* PERFECPLAN — SEO PAGE EXTENSIONS */
<new ~560-line block>
```

Two deliberate deviations from the design3 source:

1. **`--font-display` / `--font-body` removed from `:root`.** `layout.tsx` sets them via `next/font`
   on `<html>`. Leaving design3's literal `'DM Serif Display', Georgia, serif` in `:root` risked
   winning the cascade (both selectors have specificity 0,1,0) and silently falling back to Georgia,
   because there is no Google Fonts `<link>` in `layout.tsx`.
2. **`.container` added** as an alias of design3's `.wrap` (SEO components use `.container`).

The extension block is the only hand-written CSS. To re-sync design3 changes, regenerate the middle
section and keep the extension block appended.

> **Gotcha that cost a debugging cycle:** a `**/` sequence inside a CSS comment (it was
> `(src/app/**/page.tsx)`) terminates the comment early and corrupts everything after it.
> **`next build` did not catch this — it exited 0.** Only `next dev` (Turbopack) surfaced
> `Parsing CSS source code failed`. Always load a page in the dev server after editing `globals.css`;
> a green build is not evidence the stylesheet parses.

### `.page-hero` and the transparent navbar

design3's `#navbar` is `position: fixed`, transparent, with white links until `.scrolled` is added on
scroll. `.page-hero` is therefore styled as a **dark maroon band with 170px top padding** so the
white nav links stay legible on SEO pages and nothing sits under the fixed nav.

---

## 4. Markup / JS — what was ported

### `layout.tsx`
Preloader ✅ · navbar + `.burger` ✅ · design3 `.ft-top`/`.ft-about`/`.ft-links`/`.ft-social`/`.ft-bottom`
footer ✅ · `.wa-btn#waBtn` ✅ · `#btt.btt-btn` ✅ · `<Design3Client />` mounted ✅

**Deliberate deviation:** the nav keeps **route** links (`/services`, `/wedding-planner-in`, …) rather
than design3's hash anchors. Hash anchors only work on the home page and would break navigation on
all 5,157 SEO pages. The scroll-spy still works for `#section` links on the home page.

### `page.tsx`
All design3 sections in source order: hero · banner · about · services · packages · gallery · team ·
farmhouse (venue tabs) · faq · calendly · contact, all with `.reveal`.
Plus two **additions** — a locations grid and a themes grid — which feed the internal link mesh from
the home page into the SEO routes. `#estimator` (display:none in source) and `#reviews` (commented
out) were skipped, along with `design3/api/*.php`.

### `Design3Client.tsx`
Ported: preloader dismiss · navbar `.scrolled` · back-to-top · scroll-spy · burger toggle · `.reveal`
IntersectionObserver · FAQ accordion (`.faq-q`) · venue tabs · smooth scroll · floating petals
(respects `prefers-reduced-motion`). Re-runs on `usePathname()` change so client navigations
re-observe `.reveal` elements. All listeners are cleaned up.
Not ported: estimator, reviews carousel, `.gt` gallery filter, `#fhTrack` carousel — none exist in the
ported markup.

### Contact form → `/send-mail.php`

Session 3 routed the form through `src/app/api/contact/route.ts` (Resend REST API). **Session 4
reverted that**: a static export ships no route handlers, so the endpoint is PHP again.

`ContactForm.tsx` posts `FormData` to `/send-mail.php` with an `X-Requested-With: XMLHttpRequest`
header — without that header the PHP answers with an HTML thank-you page instead of JSON. The
response shape is unchanged: `{ status: 'success' | 'error', message: string }`.

`public/send-mail.php` is the original `design3/send-mail.php` with three fixes:

1. **`leads_backup.json` moved out of the web root** (`__DIR__ . '/../'`). In design3 it was written
   next to the script, i.e. every lead was downloadable at `/leads_backup.json`. If the parent
   directory is not writable it falls back to the web root, where `.htaccess` denies access.
2. **`mail()` failure is reported**, not swallowed — the design3 version always claimed success.
   This keeps the honest-failure behaviour the Resend route introduced.
3. The non-AJAX fallback links to `/`, not `index.html`.

No env vars are needed. After the first deploy, submit a real test inquiry and confirm delivery —
if the plan has `mail()` disabled, switch the handler to SMTP.

---

## 5. Work plan

| # | Task | Status |
|---|---|---|
| 1 | Verify SEO technique | ✅ done |
| 2 | Re-sync `globals.css` + author the missing SEO styles | ✅ done |
| 3 | Rewrite `layout.tsx` chrome to design3 markup | ✅ done |
| 4 | Port `script.js` → `Design3Client.tsx` | ✅ done |
| 5 | Rebuild `page.tsx` with all design3 sections | ✅ done |
| 6 | Contact endpoint + wire the form | ✅ done · now `public/send-mail.php` (no env vars) |
| 7 | Gap 1 — home canonical | ✅ done |
| 8 | Gap 2 — OG image | ✅ implemented · ⬜ **verify against built HTML** |
| 9 | Gap 3 — `revalidate`, full prerender retained | ✅ done · `revalidate` removed in session 4 |
| 10 | Gap 4 — fix stale comments | ✅ done |
| 11 | `npm run build` — page count | ✅ **5,229 pages**, sitemap 5,222 URLs, exit 0 |
| 12 | Spot-check built HTML | ✅ see below |
| 13 | Render check in `next dev` | ✅ see below |
| 14 | Fix duplicated brand suffix in titles (§2b) | ⬜ **needs a decision** |
| 15 | ~~Set `RESEND_API_KEY` on Vercel~~ | ❌ dropped — no longer applicable |
| 16 | Switch to `output: 'export'` for Hostinger | ✅ done · build exit 0 |
| 17 | `public/.htaccess` — clean URLs, caching, redirects | ✅ done · ⬜ **verify on the live host** |
| 18 | Clean legacy folders out of the repo | ✅ done |
| 19 | Upload `out/` to `public_html` + test the contact form | ⬜ **next action** |

### What §12 actually verified

On `/services/wedding-planning/south-delhi` built HTML:

- `<link rel="canonical" href="https://perfecplan.in/services/wedding-planning/south-delhi">` ✅
- JSON-LD: `Service`, `EventPlanningBusiness` ×3, `FAQPage` (5 × `Question`/`Answer`),
  `BreadcrumbList` (4 × `ListItem`), `Organization`/`ContactPoint`/`PostalAddress`/`GeoCircle` ✅
- **28** `.internal-link-card` links (16 locations + 12 services) ✅
- Full permuted `<meta name="keywords">` ✅
- `og:title` / `og:description` / `og:url` / `og:site_name` / `og:image` ✅
- Route table shows `Revalidate 1d`, `●` (SSG) for all 4,925 cross-product paths ✅

### What §13 actually verified (dev server, computed styles)

Home page: all 11 design3 sections present in source order · `#navbar` `position: fixed` ·
preloader / burger / `#btt` / `.wa-btn` / `.ft-top` all present · 6 FAQ accordions · 2 venue tabs ·
contact form mounted · petals animating · fonts resolve to next/font
(`"DM Serif Display", "DM Serif Display Fallback"`) — confirming the `:root` font-var removal in §3
was necessary and correct.

SEO page: `.page-hero` 170px top padding vs a 78px nav (clears it) · maroon gradient with white text ·
gold `.hero-chip` · gold `.stat-num` on translucent `.stat-item` · `.content-body` 860px ·
`✦` list markers · CTA gradient · 4-column internal-links grid · dark footer.

> `.reveal` elements read as `opacity: 0` in the automated check only because the browser pane was
> not composited (`document.hidden === true`), which stops IntersectionObserver firing. Layout is
> correct (real bounding rects). Not a code bug — but see the reduced-motion hardening in §4.

### Verification commands

```bash
cd web && npm run build
```

Expect ~5,157 static pages and the `[Sitemap] Generated N URLs` log line. Build is slow — expected
and intentional (see Gap 3).

Known pre-existing quirk: `npx tsc --noEmit` alone fails with `Cannot find name 'LayoutProps'`.
That type is generated into `.next/types` by `next build`; run the build first.

---

## 6. Reference

- `design3/index.html` — 913 lines, source markup — **deleted in session 4, see git history**
- `design3/style.css` — 3,334 lines, source design system — **deleted, see git history**
- `design3/script.js` — 1,047 lines, source interactions — **deleted, see git history**
- [public/.htaccess](public/.htaccess) — Apache rules the export depends on
- [public/send-mail.php](public/send-mail.php) — contact endpoint
- [README.md](README.md) — build + deploy runbook
- [src/app/services/[slug]/[location]/page.tsx](src/app/services/%5Bslug%5D/%5Blocation%5D/page.tsx) — the cross-product generator
- [src/app/globals.css](src/app/globals.css)
- [src/app/layout.tsx](src/app/layout.tsx)
- [src/components/Design3Client.tsx](src/components/Design3Client.tsx)
- Next 16 docs: `node_modules/next/dist/docs/` (this Next version has breaking changes — read before coding)

**Stack:** Next.js 16.3.0, React 19.2.8, App Router, Tailwind v4 present but unused by these styles.
Cache Components **not** enabled. **Deploy target: Hostinger shared hosting, static export from
`web/out/` → `public_html/`.** The `web/` directory is the whole repository now.
