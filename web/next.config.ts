import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  async redirects() {
    return [
      // /sitemap is a common human-typed path — the real sitemap is /sitemap.xml
      { source: "/sitemap", destination: "/sitemap.xml", permanent: false },
      // the atelier domains consolidate onto the canonical storefront —
      // brand protection without duplicate-content penalties
      {
        source: "/:path*",
        has: [{ type: "host", value: "ladyluxeatelier.com" }],
        destination: "https://www.ladyluxeclub.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ladyluxeatelier.com" }],
        destination: "https://www.ladyluxeclub.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ladyluxeatelier.online" }],
        destination: "https://www.ladyluxeclub.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ladyluxeatelier.online" }],
        destination: "https://www.ladyluxeclub.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    // this app is its own workspace — keeps Turbopack from inferring a parent
    // directory (with its foreign lockfiles) as the root
    root: path.join(__dirname),
  },
};

export default nextConfig;
