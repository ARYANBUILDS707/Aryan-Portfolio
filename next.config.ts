import type { NextConfig } from "next";

/**
 * Static, frontend-only portfolio.
 * Cache Components, Partial Prefetching and agent feedback are intentionally
 * left at their defaults (off) — see docs/ARCHITECTURE.md §3.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Full CSP is tuned in M9; frame-ancestors alone is safe for dev and prod.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /*
   * Every primary section lives on the continuous root page
   * (docs/ARCHITECTURE.md). Their old routes and bookmarks land on the
   * section; the fragment is carried in the Location header and browsers
   * scroll to it.
   */
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      {
        source: "/achievements",
        destination: "/#achievements",
        permanent: true,
      },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
