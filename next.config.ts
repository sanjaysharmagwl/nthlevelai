import type { NextConfig } from "next";

function normalizeBasePath(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

const basePath = normalizeBasePath(process.env.NEXT_BASE_PATH);

const nextConfig: NextConfig = {
  // Static export — generates real HTML files for every route.
  // Perfect for GitHub Pages. Remove this line when moving to Vercel/dynamic.
  output: "export",

  // Keep basePath empty for custom domains served at root (e.g. nthlevelai.com).
  // Set NEXT_BASE_PATH="/repo-name" only when your site is hosted under a subpath.
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),

  // Required for static export with next/image
  images: {
    unoptimized: true,
  },

  // Trailing slashes ensure every route gets its own index.html
  trailingSlash: true,
};

export default nextConfig;
