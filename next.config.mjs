/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    turbopack: {
      root: process.cwd(),
    },
  },
  images: {
    domains: ["avatars.githubusercontent.com"],
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;


