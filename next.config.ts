import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — generates real HTML files for every route.
  // Perfect for GitHub Pages. Remove this line when moving to Vercel/dynamic.
  output: "export",

  // If deploying to https://username.github.io/nthlevelai/
  // set basePath to "/nthlevelai". For a custom domain (nthlevelai.com)
  // leave this commented out.
  // basePath: "/nthlevelai",

  // Required for static export with next/image
  images: {
    unoptimized: true,
  },

  // Trailing slashes ensure every route gets its own index.html
  trailingSlash: true,
};

export default nextConfig;
