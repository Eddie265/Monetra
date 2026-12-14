import type { NextConfig } from "next";

const config: NextConfig = {
  images: { qualities: [82] },
  async headers() {
    return [
      {
        source: "/film/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default config;
