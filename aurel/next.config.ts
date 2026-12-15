import type { NextConfig } from "next";

const config: NextConfig = {
  images: { qualities: [82] },
  async headers() {
    return [
      {
        source: "/sun/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
};

export default config;
