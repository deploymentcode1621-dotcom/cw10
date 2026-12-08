import type { NextConfig } from "next";

/**
 * One official domain.
 * 1. In Vercel: Project > Settings > Domains, add ashwinineurocarecenterlatur.com (primary) and
 *    www.ashwinineurocarecenterlatur.com (set to redirect to the primary).
 * 2. Set NEXT_PUBLIC_SITE_URL=https://ashwinineurocarecenterlatur.com
 * 3. When the domain is live, set ENFORCE_PRIMARY_DOMAIN=1 in Vercel (Production only). The rules below then
 *    send the old vercel.app address and www to the official domain with a permanent 301.
 *    (Kept behind a switch so the site is not redirected to a domain that is not connected yet.)
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinineurocarecenterlatur.com").replace(/\/$/, "");
const primaryHost = new URL(SITE_URL).host;
const OLD_HOSTS = ["cw10-vq7i.vercel.app", `www.${primaryHost.replace(/^www\./, "")}`].filter((h) => h !== primaryHost);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    if (process.env.ENFORCE_PRIMARY_DOMAIN !== "1") return [];
    return OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${SITE_URL}/:path*`,
      statusCode: 301 as const,
    }));
  },
};

export default nextConfig;
