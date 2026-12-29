/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: {
    // Load pictures straight from their source instead of through Vercel's
    // image service (/_next/image), which has a small free allowance.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.clerk.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "adlvkgocidkmifehftjz.supabase.co",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default config;
