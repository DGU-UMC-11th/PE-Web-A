import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    VITE_API_BASE_URL: process.env.VITE_API_BASE_URL,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
