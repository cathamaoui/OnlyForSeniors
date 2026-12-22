/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Keep existing image behavior while moving to server-rendered routes.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // The trailing slash is required for static export on most hosts.
  trailingSlash: true,
};

module.exports = nextConfig;
