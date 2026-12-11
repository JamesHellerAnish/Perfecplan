/**
 * Root Open Graph image (Gap 2).
 *
 * Generated once at build time with next/og and served for every route that
 * does not define its own opengraph-image. Chosen over `app/opengraph-image.png`
 * because the only large brand asset (public/assets/banner/holi-party.png) is
 * 9.8MB — over the 8MB limit that would fail the build.
 *
 * NOTE: every SEO route sets its own `openGraph` block in generateMetadata, and
 * Next merges metadata shallowly. Verify against built HTML that og:image still
 * lands on a cross-product page; if not, add `images` to each generateMetadata
 * openGraph block instead (7 files, still purely additive).
 */
import { ImageResponse } from 'next/og'

// Metadata routes are route handlers under the hood; with output: 'export'
// Next requires them to opt into static generation explicitly.
export const dynamic = 'force-static'

export const alt = "Perfecplan — Delhi NCR's Premier Wedding & Event Planners"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 90px',
          backgroundColor: '#6B0F1F',
          backgroundImage:
            'radial-gradient(circle at 18% 18%, rgba(201,169,110,0.32) 0%, transparent 46%), radial-gradient(circle at 82% 82%, rgba(196,30,58,0.42) 0%, transparent 52%)',
          color: '#FFFDF8',
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 8,
            textTransform: 'uppercase',
            color: '#E8C96A',
          }}
        >
          {/* Plain ASCII only: next/og fetches a font per glyph, and the
              lookup for U+2726 (✦) returns 400, so it rendered as tofu. */}
          &#183; Perfecplan &#183;
        </div>
        <div
          style={{
            fontSize: 68,
            lineHeight: 1.15,
            marginTop: 28,
            fontWeight: 700,
          }}
        >
          Delhi NCR&apos;s Premier
        </div>
        <div
          style={{
            fontSize: 68,
            lineHeight: 1.15,
            fontWeight: 700,
            color: '#E8C96A',
          }}
        >
          Wedding &amp; Event Planners
        </div>
        <div
          style={{
            fontSize: 28,
            marginTop: 34,
            color: 'rgba(255,253,248,0.82)',
          }}
        >
          15+ years of heritage expertise · 500+ celebrations
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 46,
            padding: '14px 38px',
            borderRadius: 999,
            border: '2px solid rgba(232,201,106,0.6)',
            fontSize: 24,
            color: '#E8C96A',
          }}
        >
          perfectplan.co.in
        </div>
      </div>
    ),
    size,
  )
}
