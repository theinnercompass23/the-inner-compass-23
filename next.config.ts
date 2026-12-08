import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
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
  async redirects() {
    return [
      {
        source: "/online-counseling",
        destination: "/counseling",
        permanent: true,
      },
      { source: "/sg", destination: "/countries/singapore", permanent: false },
      { source: "/in", destination: "/countries/india", permanent: false },
      { source: "/de", destination: "/countries/germany", permanent: false },
      { source: "/fr", destination: "/countries/france", permanent: false },
      { source: "/nl", destination: "/countries/netherlands", permanent: false },
      { source: "/ie", destination: "/countries/ireland", permanent: false },
      { source: "/nz", destination: "/countries/new-zealand", permanent: false },
      { source: "/ch", destination: "/countries/switzerland", permanent: false },
      { source: "/my", destination: "/countries/malaysia", permanent: false },
      { source: "/jp", destination: "/countries/japan", permanent: false },
      { source: "/ph", destination: "/countries/philippines", permanent: false },
      { source: "/sa", destination: "/countries/saudi-arabia", permanent: false },
      { source: "/za", destination: "/countries/south-africa", permanent: false },
      { source: "/br", destination: "/countries/brazil", permanent: false },
      { source: "/mx", destination: "/countries/mexico", permanent: false },
    ];
  },
};

export default nextConfig;
