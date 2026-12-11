# Perfecplan — perfecplan.in

Next.js 16 (App Router) site for Perfecplan, Delhi NCR wedding & event planners.
It is built as a **static export** and hosted on **Hostinger shared hosting**.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Note: `npm run dev` serves the app from a Node server, so `/send-mail.php` will
404 locally. The rest of the site behaves identically to production.

## Build the deployable site

```bash
npm run build
```

`output: 'export'` in [next.config.ts](next.config.ts) makes this write the whole
site — ~5,200 prerendered HTML pages, the hashed `_next/static` bundle, every
file from `public/`, `sitemap.xml` and `robots.txt` — into **`out/`**. There is
no separate export step and no Node process in production.

## Deploy to Hostinger

1. `npm run build`
2. Upload the **contents of `out/`** (not the `out` folder itself) into
   `public_html` on Hostinger — hPanel → File Manager, or SFTP.
   Zipping `out/` and using File Manager's *Upload → Extract* is much faster
   than transferring ~5,200 files one by one.
3. Make sure the hidden files came across: **`.htaccess`** and
   **`send-mail.php`** must both sit at the top of `public_html`.
   File Manager hides dotfiles by default — enable "show hidden files".
4. Delete stale files from any previous deploy so old pages do not linger.

### What `.htaccess` does

[public/.htaccess](public/.htaccess) ships inside the export and handles:

- **Clean URLs** — the build writes `services.html`, the sitemap advertises
  `/services`; the rewrite rules serve one from the other and 301 away any
  `.html` suffix or trailing slash, so each page has exactly one URL.
- **HTTPS + non-www redirects**, matching the canonical tags. If you serve the
  site from `www.perfecplan.in` instead, flip the www rule.
- **Caching** — `_next/static` assets are content-hashed and cached for a year;
  HTML is always revalidated so deploys take effect immediately.
- `ForceType image/png` for `opengraph-image`, which `next/og` writes without a
  file extension.
- Blocking public access to `leads_backup.json`.

### Contact form

A static export cannot run Next.js route handlers, so
[src/components/ContactForm.tsx](src/components/ContactForm.tsx) posts to
[public/send-mail.php](public/send-mail.php), which runs on Hostinger's PHP
runtime and returns `{ status, message }`.

The handler mails `pragati.sharma@perfectplan.co.in` via PHP `mail()` and also
appends every lead to `leads_backup.json` one directory **above** `public_html`,
so a mail failure never loses an inquiry. If that parent directory is not
writable it falls back to `public_html` — where `.htaccess` denies access to it.

After the first deploy, submit a test inquiry and confirm the email arrives.
If `mail()` is disabled on the plan, the form now reports the failure instead of
claiming success; switch `send-mail.php` to SMTP in that case.

## Constraints that come with static export

- No `/api/*` route handlers, no Server Actions, no ISR/`revalidate`.
- Every dynamic segment must keep its `generateStaticParams` — a route without
  it fails the build.
- `next/image` optimization is off (`images.unoptimized`); size images before
  committing them. `public/assets/entry-grand-2.mp4` (31 MB) and
  `public/assets/banner/holi-party.png` (10 MB) dominate first paint and are the
  obvious candidates to compress.
- Metadata routes (`robots.ts`, `sitemap.ts`, `opengraph-image.tsx`) need
  `export const dynamic = 'force-static'`.

## Project notes

- [DESIGN3_PORT_SUMMARY.md](DESIGN3_PORT_SUMMARY.md) — how the original
  `design3/` static site was ported to the App Router.
- [CONTENT_AUDIT.md](CONTENT_AUDIT.md) — content/SEO audit.
