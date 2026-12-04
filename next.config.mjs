/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit plain static HTML/CSS/JS into ./out — no Node server needed to host it.
  // Every route below is prerendered at build time, so the pages stay crawlable.
  output: 'export',

  // Directory-style URLs (/services/marine/index.html) so the export works on
  // any static host without rewrite rules.
  trailingSlash: true,

  images: {
    // next/image optimisation needs a server; static export uses the raw files.
    unoptimized: true,
  },
};

export default nextConfig;
