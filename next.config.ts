import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    localPatterns: [
      { pathname: "/portrait/**", search: "" },
      { pathname: "/certificates/**", search: "" },
      {
        pathname: "/projects/**",
        search: "?v=2",
      },
    ],
  },
};

export default nextConfig;
