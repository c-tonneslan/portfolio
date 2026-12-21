import type { MetadataRoute } from "next";

// Built once at build time; no function runs per request.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://c-tonneslan-portfolio.vercel.app/sitemap.xml",
  };
}
