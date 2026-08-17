import type { NextConfig } from "next";

// GitHub Pages serves this repo from /portfolio, so routes and assets need that
// prefix. CI sets NEXT_PUBLIC_BASE_PATH; local dev and local builds leave it
// empty so the site stays at the root of localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Emit a plain directory of HTML/CSS/JS into out/ — Pages has no Node server.
  output: "export",
  basePath,
  // Static hosts resolve /about/ to /about/index.html; without this they 404.
  trailingSlash: true,
  // The image optimiser needs a server, which a static export doesn't have.
  images: { unoptimized: true },
};

export default nextConfig;
