import type { NextConfig } from "next";

// The site is exported as static HTML (`out/`) and served by Cloudflare Workers
// static assets. Security headers live in `public/_headers`, because Next.js
// `headers()` is not applied to static exports.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
};

export default nextConfig;
