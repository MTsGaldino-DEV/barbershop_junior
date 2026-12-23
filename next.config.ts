import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: gera a pasta `out/` para hospedagem comum (cPanel/HostGator).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
