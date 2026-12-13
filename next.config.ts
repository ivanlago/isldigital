import type { NextConfig } from "next";

const saasOrigin = "https://saas3-three-drab.vercel.app";

const config: NextConfig = {
  async rewrites() {
    return [
      { source: "/privacidade", destination: `${saasOrigin}/privacidade` },
      { source: "/termos", destination: `${saasOrigin}/termos` },
    ];
  },
};

export default config;
