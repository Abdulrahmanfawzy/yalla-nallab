// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
    images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "yalla.nelaab.huma-volve.com",
        pathname: "/storage/**",
      },
    ],
  },
}

export default nextConfig
