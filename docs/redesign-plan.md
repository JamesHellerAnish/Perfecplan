# Perfecplan website redesign: plan

Status: **planning, nothing built yet.** Mock-ups of the three directions are on the canvas
"Perfecplan redesign directions": https://claude.ai/artifact/6e7FLWWpPk4jwN3ZqSfo4s

Working branch when the build starts: `design-revamp`, cut from `homepage-recent-events`
(which already carries the theme images, Recent Events, the contact split and the new email).
Nothing is pushed or deployed without an explicit yes.

---

## 1. The brief, restated

| Ask | What it means for the build |
|---|---|
| Doesn't look like a typical Claude/AI-made site | No cream + serif + terracotta, no `~ Label ~` eyebrows, no one-italic-word headlines, no emoji in headings, no identical rounded card grids, no fade-up on every section. |
| Colours taken from the two events' photos and b-roll | The palette is measured from the Namo Book Fest and Max Mueller Bhavan Diwali media (section 3). Re-run it when the new media arrives. |
| More engaging, not empty or minimal | Photo-dense sections. Every block leads with real event photography, and grids are tight, not airy. |
| Luxury in the manner of Hasselblad and Apple | Borrow their principles, not their look (section 2). |
| No complicated animation | No preloader, no floating petals, no count-ups, no parallax. One motion vocabulary only. |
| Hover shows sliding images and details | Every photo tile holds 3 to 5 photos. On hover it slides through them and a details panel appears (section 5). |

## 2. What we take from the references (principles only)

**Hasselblad** (studied 11 Dec 2026)
- One subject per screen: a full-bleed image, one short title, two small outlined buttons.
- Dark grounds make the photograph the only colour on screen.
- The menu is tiny and quiet, and the wordmark carries the brand.

**Apple** (apple.com/in, studied 11 Dec 2026)
- Full-width hero panels alternate light and dark, so the page has rhythm without decoration.
- Below the heroes, a two-up tile grid with 12 px gutters. Each tile has a headline, one line of text, two actions, and a big image below.
- One sans family, large and tight. Pill buttons: one filled, one outlined.
- Dense: the page is never empty, but every tile still has one idea.

**Not copied:** their logos, product imagery, exact layouts or copy.

## 3. Colour, measured from the event media

Median-cut quantisation over all photos of each event (`web/public/img/events/*-700.webp` + poster):

| Namo Book Fest | Hex | Share | Max Mueller Bhavan Diwali | Hex | Share |
|---|---|---|---|---|---|
| Hall dark | `#0B0909` | 15% | Smoke | `#705E4D` | 15% |
| Stage blue | `#5C79B8` | 13% | Brass | `#9C8061` | 11% |
| Paper white | `#F2F1F4` | 12% | Khaki | `#AB9C84` | 11% |
| Brick | `#613226` | 10% | Cocoa | `#604434` | 10% |
| Slate | `#27292F` | 10% | Lamp-black | `#231A17` | 10% |
| Clay | `#AA7A61` | 8% | Parchment | `#DACFB2` | 9% |
| Rose dust | `#EAD4CA` | 5% | Lawn moss | `#3B403C` | 5% |

The site's own wedding photos add mint-and-gold drapes, magenta and saffron (gallery-1, gallery-4) and dusk blue (Crystal Farms).

**When the new media arrives** (photos + b-roll of two more events), re-run the same script on stills plus 1 frame per second of the b-roll. Adjust token values only, never the structure.

## 4. The three directions (round 2, 11 Dec 2026)

Round 1 (After Dark, Stage Blue, Jharokha) was rejected as less elegant than the current site. Round 2 keeps the current site's kind of type: a high-contrast serif for headings and a geometric sans for text. It also keeps its blush, maroon and gold. It changes the approach through image scale, placement and video.

| | 1. Ivory Gallery | 2. Atelier | 3. Folio |
|---|---|---|---|
| Fonts | DM Serif Display + Outfit (today's pair) | Bodoni Moda + Jost (finer, more couture) | Cormorant Garamond + Outfit (literary) |
| Ground | blush ivory `#FDF8F5` | white + warm stone `#F5F1EC` panels | warm white `#FFFDFB` + blush band `#F8EEEA` |
| Accent | maroon `#8B1A2B` for actions only; gold `#C9A96E` hairlines | maroon pills; one dark `#231815` tile | maroon text links with underline |
| Hero | Centred headline above a triptych: portrait wedding reel in the middle, two stills of different sizes offset up and down | Centred headline and pills, a wide rounded lantern-lawn photo, and the portrait reel floating over its corner | Headline left; overlapping collage on the right (large tent photo, portrait reel overlapping, small chandelier square) |
| Events | Editorial spreads: an 8-column photo with a small portrait video and text, mirrored for the next event | Apple-style: centred title, then a 3-up media row of unequal widths (Diwali) or a full-width video with a three-fact spec row (Namo) | Catalogue strips: 3 images of unequal widths edge to edge, then one hairline row (event, venue, city and year, what we ran) |
| Services | 4 portrait tiles on a staggered baseline; hover slides the photos and a line appears | 2-up rounded tiles (Weddings, Venues) | A list of large serif names; hover shows a floating photo and shifts the name |
| Founder | Portrait beside a serif statement | Small portrait centred above the call to book | Half-screen portrait split |

**Hover** is the same in all three. Photos slide sideways through the event, and details appear: a caption pill in 2, a description line in 1, and the floating preview in 3's list.

**Checked:**
- All three render at 1440 px, and the hover slides work.
- Contrast was fixed after the design critique. Muted text is 4.9 to 6.1:1, and the small captions moved from 4.0 to 4.6:1 or above.
- **Not yet responsive:** the mock-ups use fixed desktop grids. The build stacks every grid to one column below 768 px, turns the triptych and the collage into a swipe row, and turns the hover list into tappable rows with thumbnails.

### Decision (11 Dec 2026): 2. Atelier, built mobile-first

**Tokens:**

| Role | Value |
|---|---|
| ground | `#FFFFFF` |
| panel | `#F5F1EC` |
| dark tile | `#231815` |
| ink | `#231815` |
| muted text | `#6F625D` (5.2:1 on panel) |
| label text | `#74665F` |
| action | `#8B1A2B` (maroon pill / link) |
| gold link on dark | `#E7C89A` |
| hairline | `#EEE7E1` |

- **Fonts:** Bodoni Moda (headings, 400) and Jost (text, 300/400), both via `next/font/google`.
- **Radii:** media 18 px on phones and 22 px on desktop; tiles 24/28 px; pills fully rounded.

**Mobile-first rules (phone is the base; one breakpoint at 900 px):**

| | Phone (base) | ≥ 900 px |
|---|---|---|
| Nav | Wordmark plus a Menu button that opens a full-width sheet of large serif links | Wordmark, 5 text links, maroon "Book a call" pill |
| Booking | Sticky bottom bar: "Book a call" plus "WhatsApp" (46 px tall) | Hidden; the nav pill does the job |
| Hero media | Portrait 4:5 photo; the reel floats over the bottom-right corner at 34% width | 16:8 landscape photo, reel at 19% |
| Photo groups | Swipe rows with scroll-snap; each slide is 80–86% wide so the next one peeks in; captions always visible | Fixed grids; hover slides through the photos and fades the caption in |
| Spec facts | Stacked label/value rows with hairlines | Three centred columns |
| Tiles | One column | Two columns |
| Type | `clamp()` against container width: h1 44 → 100 px, h2 36 → 64 px | |

**Checked in the browser:**
- At 375 px: no horizontal overflow (scroll width = 375) and the sticky bar works.
- At 1440 px: the mobile-only parts are hidden and the hover slide works.
- **Canvas:** the desktop board and the 390 px phone board sit side by side.

## 5. Hover interaction spec (all directions)

- **Markup:** a tile is an `<a>` (or contains one) wrapping:
  - a `.track` of 3 to 5 `<img>`s, each 100% of the tile;
  - a `.info` panel holding the title, place and year, and "what we ran".
- **Desktop (`@media (hover:hover)`):**
  - On `:hover` and `:focus-visible` the track steps through the images, about 1.7 s each, with a 0.8 s ease between steps. It loops while hovered and returns to the first image on leave.
  - The info panel slides up from a 64 px peek (A) or fades up (B). In C, the plate wipes in with `clip-path`.
- **Touch:**
  - No hover. Tiles show image 1 with the title visible.
  - A horizontal `scroll-snap` swipe moves through the images, and dots show the position.
  - The first tap opens the info; a tap on "See the event" navigates.
- **Keyboard:** `:focus-visible` triggers the same behaviour as hover. Tab order follows the visual order.
- **Reduced motion:** no sliding. Images crossfade only on explicit next/prev buttons, and the info panel is always visible.
- **Performance:**
  - Image 1 loads normally (lazy below the fold).
  - Images 2 to N are not loaded until hover intent: `pointerenter` or `focus` sets `src` from `data-src`, after an IntersectionObserver confirms the tile is near the viewport.
  - All images are 700w WebP inside tiles, and 1600w only for full-bleed.
- **Implementation:**
  - One client component, `<SlideTile images={[…]} title place year details href />`.
  - CSS keyframes rather than a JS timer, so nothing runs when not hovered.
  - JS only does the lazy `src` swap and the touch dots.

This is the only motion on the site, apart from native smooth scrolling and the FAQ open/close.

## 6. Homepage: section-by-section mapping (current to new)

| # | Today (`app/page.tsx`) | Problem | New |
|---|---|---|---|
| — | Preloader with petals, floating petals site-wide | Slow and decorative; reads as template | **Remove** both, and the petals code in `Design3Client`. |
| 1 | Hero: 31 MB video, chip "✦ … ✦", italic "Perfection", curve SVG | Heavy LCP; AI tells | Full-bleed hero: a still (Diwali lawn) or a short b-roll under 4 MB with a poster image; one plain headline, one line, two buttons. No chip, no curve. |
| 2 | Counter strip (15+, 500+, 197, 25), count-up | Count-up animation; generic stat row | Fold "15 years, 500+ celebrations" into the founder section copy. Drop the strip. |
| 3 | "Shaadi Season 2026–27 🎊" banner card | Emoji, promo-card look | A seasonal line in the hero, or a slim announcement bar; no emoji. |
| 4 | About, with **Unsplash stock photos** | Not their work; a trust problem | Merged into the founder section with real photos (founder + event). |
| 5 | Services: 6 identical cards, FA badges | SaaS-card kit | "What we plan": 4 to 6 SlideTiles (filmstrip or 2-up), each sliding through real photos. "All 25 services" link. |
| 6 | Packages: 3 cards with check lists, "Most Popular" | Pricing-table template | "Three ways to plan": one row per scale (intimate, grand, destination) with guest range and what's included as a compact list beside one photo. Links to the cost guides. |
| 7 | Gallery: 8-image grid with zoom-in | Unlabelled, no story | Becomes part of Recent events / work: each event is a SlideTile with details. The bare gallery is removed. |
| 8 | Recent Events (Namo, Diwali) with videos | Good content, card styling | Moves up to section 2 directly after the hero, as the headline proof. Videos play only on hover or tap, muted. |
| 9 | Founder card | Fine content | Full-width split: portrait plus a short story and the two contact actions. |
| 10 | Venues: tabs for Jade Garden / Crystal Farms | Tab UI hides one venue | Two side-by-side SlideTiles, one per venue, with amenities in the info panel. No tabs. |
| 11 | Explore: 6 tiles + area chips | Icon + number tiles | Tight 3-by-2 mosaic (B structure): Services 25, Locations 197, Themes 31, Venues 2, Guides 20, Cost guides 15, each with a photo. The area chips stay as plain text links. |
| 12 | FAQ accordion + emoji + photo | Emoji | Native `<details>`, two columns, no emoji, no photo. |
| 13 | Contact: info + Calendly / form split | Works | Restyle only. Keep the 50/50 split, label the form fields properly, keep `send-mail.php`. |

**New order:** Hero → Recent events → What we plan → Three ways to plan → Venues → Founder → Explore → FAQ → Contact.

## 7. Site shell and shared components

| Component | Used by | Change |
|---|---|---|
| `layout.tsx` nav | all | Wordmark instead of the JPEG logo at small size, or a cleaned SVG of the logo if one exists. Links: Weddings, Cultural events, Venues, Themes, Pricing, plus a "Book a call" button. Drop "✦". Mobile: full-screen sheet. |
| `layout.tsx` footer | all | Darker band with 4 link columns (services, locations, themes and guides, contact), the address line and socials. No decoration. |
| Fonts | all | Swap `DM_Serif_Display` + `Outfit` for `Bodoni_Moda` + `Jost` via `next/font/google`. |
| Font Awesome | all | Remove the CDN. Replace with ~12 inline SVG icons (phone, WhatsApp, mail, map pin, Instagram, arrow, chevron). |
| `PageHero` | 13 page types | Remove the orbs and curve. Photo hero becomes full-bleed with a dark scrim. Chip becomes breadcrumbs only. The stats row becomes plain text, with no count-up. |
| `Highlights` | services, locations | Becomes a 2-up / 4-up mosaic of photo tiles; SlideTile where 3+ photos exist. |
| `CTABanner` | most | Solid band (brass or stage blue): headline, one line, two buttons. |
| `FAQSection` | most | Already native `<details>`; restyle. |
| `PlacePhotos` | locations | SlideTile strip per place. |
| `ThemePalette` | themes | Keep the swatches and AI concept image with its caption. Restyle to the tokens. |
| `RelatedLinks`, `LocationDirectory`, `Breadcrumbs` | inner | Typography and spacing only. |
| `Design3Client` | all | Strip the preloader, petals, reveal, count-up and venue tabs. Keep the mobile nav, scroll state, FAQ (until it moves to native `<details>`) and smooth scroll. |
| `globals.css` (5,823 lines) | all | Rewrite as tokens plus about 10 component files; delete dead rules. Target under 2,000 lines. |

## 8. Inner page templates

All URLs, metadata, canonical tags, JSON-LD, sitemap and robots stay exactly as they are. This is a visual redesign, not an SEO change.

| Route | Count | Plan |
|---|---|---|
| `/services`, `/services/[slug]` | 1 + 25 | Hero photo → what's included → SlideTile gallery → FAQs → CTA. |
| `/services/[slug]/[location]` | many | Same template plus the place photos strip. |
| `/wedding-planner-in`, `[location]` | 1 + 197 | Directory becomes a searchable list. Location page uses the place hero, highlights and services there. |
| `/wedding-themes`, `[theme]` | 1 + 31 | Index becomes a mosaic of the 31 concept images. Theme page shows the palette, concept image ("AI-generated" caption kept) and details. |
| `/venues`, `[slug]` | 1 + 2 | Full-bleed venue hero, SlideTile per space, amenities, map link. |
| `/guides`, `[slug]` | 1 + 20 | Reading layout: 68-character measure, larger body text, in-page contents list. |
| `/cost-guide`, `[slug]` | 1 + 15 | Table-led layout with a clear price range block and a CTA. |
| `opengraph-image.tsx` | 1 | New colours and fonts. |

## 9. Quality bar (checked before any merge)

- **Accessibility:**
  - Body text 4.5:1, large text 3:1.
  - Visible focus everywhere.
  - Touch targets at least 44 px.
  - Every image has alt text; decorative images use `alt=""`.
  - Reduced motion respected.
  - Run the `design:accessibility-review` skill.
- **Performance:**
  - Hero LCP image ≤ 250 KB; replace the 31 MB hero video (b-roll ≤ 4 MB, 720p, crf 27, with a poster).
  - No layout shift from fonts (`next/font`).
  - Lighthouse mobile Performance ≥ 85.
- **Responsive (mobile-first):** write base CSS for phones and add `min-width` queries only; check at 360, 390, 768, 1280 and 1440 px. No horizontal overflow, and all hover content reachable on touch.
- **Design review:** run `ui-design-review:ui-review` on the homepage plus one page of each template, and `ui-compare` against real luxury event and venue sites. Fix with `ui-polish`.
- **Copy:** review with `design:ux-copy`. Sentence case throughout; no invented numbers.
- **Build:** `npm run build` passes and the static export opens locally. The contact form is checked on Hostinger staging, since PHP doesn't run locally.

## 10. Build phases (after a direction is chosen)

1. **Tokens and type:**
   - CSS custom properties, fonts and icons swapped.
   - Font Awesome removed.
   - The preloader and petals removed.
2. **Shell:** nav, footer, buttons, form fields and focus styles.
3. **SlideTile:** the one interactive component, plus its touch and reduced-motion behaviour.
4. **Homepage:** the new order from section 6, using real media.
5. **Shared SEO components:** `PageHero`, `Highlights`, `CTABanner` and the others. This restyles all 290+ inner pages at once.
6. **Inner templates:** the per-route layout changes from section 8.
7. **CSS clean-up:** delete the dead rules from `globals.css`.
8. **QA:**
   - Run section 9.
   - Screenshot each template at phone and desktop sizes.
   - Fix what turns up.
9. **Handover:**
   - Commit on `design-revamp`.
   - Open a PR only on your yes.
   - Deploy to Hostinger only on your yes. Back up `public_html` first.

Each phase is its own commit, so any step can be reverted alone.

## 11. Media still needed

| Item | Why | Spec |
|---|---|---|
| Photos and b-roll from the 2 new events | Palette re-check, plus new SlideTiles | Any size; I convert to 700w + 1600w WebP. 4 to 8 photos per event, the best b-roll 8 to 15 s. |
| A real "about" photo (team at work) | Replaces the Unsplash stock photos | Any. |
| Logo as SVG or a high-resolution PNG | The nav and footer at a crisp size | If one exists. |
| Event facts | Details panels | For each event: venue, month and year, rough guest count, what Perfecplan ran. Only facts you're happy to publish; no names. |

## 12. Decisions needed from you

1. ~~Direction~~: decided, **2. Atelier**, mobile-first.
2. **Hero:** a still photo, or a new short b-roll (needs the new media).
3. **Packages:** keep three named packages, or the "three ways to plan" rows.
4. **Rating:** "4.9 ★ client rating" appears in the inner-page stats. Is there a source (Google reviews)? If not, remove it.
5. **Copy claims:** confirm "15 years", "500+ celebrations" and "second-generation".
6. **Earlier assumptions:** "Namo Book Fest", "Rudraksh International Convention Centre", the "Max Mueller Bhavan" spelling, and the 2026 dates.

## 13. Loose ends from earlier work (still open)

- The README title and the `.htaccess` comment still say perfecplan.in.
- The Calendly link is still `calendly.com/pragati-sharma-perfecplan/30min`.
- Hostinger `public_html` still holds the public zip, and admin-access mode is on.

## 14. Build log

**11 Dec 2026: first Atelier build** (branch `design-revamp`, not pushed)

**Shell**
- Fonts changed to Bodoni Moda and Jost.
- New light nav: a Menu sheet on phones, a pill on desktop.
- Sticky "Book a call" / WhatsApp bar on phones.
- New footer.
- Removed:
  - the preloader, petals and floral watermark
  - scroll reveal, count-ups, the progress bar and back-to-top
  - the floating WhatsApp button

**Homepage** (`web/src/app/page.tsx`, styles in `web/src/app/atelier.css`)
- Hero with a lantern-lawn photo and the floating wedding reel.
- **Shaadi season 2026–27 banner:** a b-roll and photo collage (three loops cut from the entrance reel).
- **Premiere Night card:** uses the "Website showcase · A — The Reel" poster.
  - Friday 18 Dec 2026, 7:30 pm, Mitron Farms & Resorts, Chattarpur.
  - **The card is dated. Remove or replace it after 18 December.**
- Diwali and Namo events.
- Services rail, three plans, the two venue tiles, Explore, FAQ (native `<details>`), and the founder call with Calendly and the form.
- The Recent Events component was folded in, and the gallery section dropped (its photos now live in the collage, the services and the hover slides).

**Inner pages**
- `PageHero` was rewritten: a light hero, an optional photo, and a facts row.
- Overrides at the end of `atelier.css` restyle every remaining template through tokens and a few selectors.

**Checked**
- 375 px and 1440 px: no horizontal overflow, and hover slides work.
- `next build` passes.
- No console errors.

**Still open**
- Prune the dead rules from `globals.css`.
- Swap Font Awesome icons in the templates for inline SVG.
- Confirm the 15+ / 500+ / 4.9 claims.

**11 Dec 2026: second pass (user feedback)**
- Page base is back to the original ivory `#fffdf8`, and alternating panels use the original blush `#fff0f2`.
- The header and footer use the "PP by Pragati" logo (`/assets/logo/perfecplan-mark.webp`, cropped from the original PNG) in place of the word mark.
- Namo Book Fest is now a collage:
  - the chanting reel
  - three b-roll loops with no identified people: packed hall, red-carpet rangoli, students at a stall
  - two photos
- The original utility controls are restored with their original styles:
  - phone Call / WhatsApp / Enquire bar
  - floating WhatsApp button
  - back-to-top
  - scroll progress line
- The experience strip (15+ years, 500+ celebrations, 197 areas, 25 services) is back under the hero.
- Namo now has a row of three photos of Pragati with guests (Suzene, Anupriya, Ashok Srivastava); names are kept out of the captions and alt text.
- Instagram is now @events_perfectplan, and Pragati's own Instagram is linked in the contact section.
- Section backgrounds use the original site's pink gradients again (ivory to blush), not plain white.
- Namo interview photos are shown whole, never cropped.
- The cover now shows a collage of the fest's important guests (Narendra Modi on the Rudraksh LED screen, Yogi Adityanath, the First Lady of Japan, and Pragati with guests) in place of the venue photo.

### 25 December 2026: shaadi season, recent events, Delhi venues

- The banner now asks for shaadi 2026–27 bookings, over a graded film from real events. The guests' collage moved into the Namo section.
- Homepage scroll scenes (`web/src/components/ScrollScenes.tsx`, styles at the end of `atelier.css`):
  - banner film settles into a card
  - Namo: the full hall pulls back into a grid, then a swipeable strip of uncropped photos
  - Premiere Night (18 December, now in the past tense): a round opening widens into the stage, then drifting photo columns
  - wedding, haldi, mehendi, VIP wedding and Diwali share one turning wheel
  - with reduced motion or no JavaScript, everything is laid out plainly
- Event pictures and films use the Drift & Grow grade. `tools/media.py` exports them; ids are listed there.
- All 99 Delhi areas, plus the Gurgaon and Noida pages, show banquet looks instead of monuments (`venuePhotos.ts`). They are AI-generated concepts, labelled as such, never named venues. Each area also has one real photo from our events.
- Each of the 25 services has its own picture. Index pages have hero photos.
- Still to do: other NCR areas and destinations keep their place photos.
- "Plan with us" is now a row of panels: the one pointed at widens sideways and shows its line (same behaviour as the Drift & Grow site). Phones get full-width rows.
- Deployed to perfectplan.co.in on 25 December 2026. `tools/upload.py` uploads the zipped export in resumable chunks.
