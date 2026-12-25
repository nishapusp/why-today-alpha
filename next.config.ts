import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build timestamp, compared with the Blobs sync time in lib/editionStore.ts to
  // decide whether this deploy's bundled data/*.json or Blobs is newer.
  env: { WT_BUILD_TIME: String(Date.now()) },
  async rewrites() {
    return {
      beforeFiles: [],
      // Share cards rendered at build live in public/cards/ and are served as
      // static files. Cards for stories published after the build (editions now
      // arrive without a deploy) fall through to Blobs.
      afterFiles: [{ source: "/cards/:file", destination: "/api/cards/:file" }],
      fallback: [],
    };
  },
};

export default nextConfig;
