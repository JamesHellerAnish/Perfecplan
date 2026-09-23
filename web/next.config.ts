import path from "node:path";
import type { NextConfig } from "next";

/**
 * Static export for Hostinger shared hosting.
 *
 * `output: 'export'` writes a fully static site to `out/` at build time — no
 * Node server, no ISR, no /api routes. The contact form therefore posts to
 * `public/send-mail.php`, which ships inside the export and runs on Hostinger's
 * PHP runtime.
 *
 * `trailingSlash` stays false so the emitted URLs match the ones in sitemap.ts
 * and the canonical tags (/services/decor, not /services/decor/). Apache serves
 * those extensionless paths via the rewrite rules in `public/.htaccess`.
 *
 * `images.unoptimized` is required: the next/image optimizer needs a server.
 */
const nextConfig: NextConfig = {
  // Pin the workspace root: an unrelated package-lock.json sits above this
  // directory and Turbopack would otherwise infer the wrong root.
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
