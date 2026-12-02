import type { NextConfig } from "next";

// Turnstile is the only third-party origin the browser talks to: its script,
// its challenge iframe and its XHRs all come from here. Directus is never
// reached directly — images go through the same-origin /media/[id] proxy.
const TURNSTILE = "https://challenges.cloudflare.com";

// 'unsafe-inline' scripts are required by Next's inline hydration payloads
// without a per-request nonce, and a nonce would force every page into dynamic
// rendering. The policy's value is in everything else it pins down: framing,
// plugins, <base> hijacking, form targets and which origins may load scripts.
// Dev additionally needs 'unsafe-eval' for React's debugging and HMR.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${TURNSTILE}${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${TURNSTILE}`,
  `frame-src ${TURNSTILE}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // No includeSubDomains/preload: other subdomains of the production domain
  // aren't managed from this repo, so this only commits the site itself.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Traces and copies only the runtime-needed node_modules into .next/standalone
  // instead of running `next start` against the full install, cutting the
  // server's baseline memory footprint.
  output: "standalone",
  // pdfkit reads its font metrics (.afm) files from disk relative to its own
  // module directory at runtime — bundling it breaks that path resolution,
  // so it must run as a plain require() instead.
  serverExternalPackages: ["pdfkit"],
  async redirects() {
    return [
      // The Pray With Us page briefly lived here before it became the prayer hub.
      { source: "/prayer/pray-with-us", destination: "/prayer", permanent: true },
      // Skeleton profiles went live with misspelt names; the slugs were corrected in October 2026.
      { source: "/missionaries/onessmas-mary-muchesia", destination: "/missionaries/onesmas-mary-muchesia", permanent: true },
      { source: "/missionaries/onesmus-mary-muchesia", destination: "/missionaries/onesmas-mary-muchesia", permanent: true },
      { source: "/missionaries/serge-olivia-razafinjatoniry", destination: "/missionaries/serge-olivia-razafinjatoniary", permanent: true },
      { source: "/missionaries/martin-faith-marara", destination: "/missionaries/martin-chun-marara", permanent: true },
    ];
  },
  images: {
    // Every <Image> (public/photos and the /media/[id] Directus proxy) is
    // re-encoded to whichever of these the browser's Accept header supports.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
