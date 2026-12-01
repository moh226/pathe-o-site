import type { NextConfig } from "next";

const silo = new URL(process.env.SILO_ENDPOINT ?? "http://localhost:9000");

const nextConfig: NextConfig = {
  cacheComponents: false,
  images: {
    remotePatterns: [
      {
        protocol: silo.protocol.replace(":", "") as "http" | "https",
        hostname: silo.hostname,
        port: silo.port,
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "patheo.fr",
        pathname: "/**",
      },
    ],
  },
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
