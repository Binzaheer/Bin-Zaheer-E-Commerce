/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: false,

  experimental: {
    turbo: false,
    serverActions: {
      bodySizeLimit: "10mb", // ✅ FIX: image upload limit
    },
  },

  images: {
    domains: ["m.media-amazon.com"],
  },
};

module.exports = nextConfig;
