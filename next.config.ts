import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/**
 * The site is fully static and loads no third-party scripts, styles, fonts or
 * images, so everything is locked to 'self'. 'unsafe-inline' for scripts is
 * required by the App Router's inline bootstrap and the theme script; nonces
 * would force every page to render dynamically. Dev mode needs eval for
 * hot reload, so the policy is only sent from production builds.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  ...(isProd
    ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // The previous site served the résumé from an API route; keep old links working.
    return [
      {
        source: "/api/resume",
        has: [{ type: "query", key: "format", value: "docx" }],
        destination: "/Daniel_Koryat_Resume.docx",
        permanent: true,
      },
      {
        source: "/api/resume",
        destination: "/Daniel_Koryat_Resume.pdf",
        permanent: true,
      },
      { source: "/cv", destination: "/Daniel_Koryat_Resume.pdf", permanent: false },
      { source: "/resume", destination: "/Daniel_Koryat_Resume.pdf", permanent: false },
      { source: "/work/:slug*", destination: "/#work", permanent: false },
    ];
  },
};

export default nextConfig;
