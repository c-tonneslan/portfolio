import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a plain static site into out/ for the GitHub Pages
// mirror (c-tonneslan.github.io), which stays up even if the Vercel Hobby
// account is paused. The Vercel build is unchanged.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport && { output: "export", trailingSlash: true }),
};

export default nextConfig;
