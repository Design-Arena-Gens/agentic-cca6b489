/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Ensure OG image generation is supported on edge runtime
    optimizePackageImports: [],
  },
};

export default nextConfig;

