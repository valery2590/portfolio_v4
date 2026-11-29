import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * CSP starts as Report-Only: the browser logs violations in the console but blocks nothing.
 * Once production shows no violations, set this to false to enforce it.
 */
const CSP_REPORT_ONLY = true;

// Everything is first-party: fonts are self-hosted by next/font, images go through /_next/image,
// Vercel Analytics loads from /_vercel/insights and contact links are plain <a> (no form, no iframes).
// 'unsafe-inline' scripts: pages are statically generated, so Next's inline bootstrap scripts can't carry a nonce.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Ignored (with a console warning) in a report-only policy, so only sent when enforcing.
  ...(CSP_REPORT_ONLY ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: CSP_REPORT_ONLY ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
