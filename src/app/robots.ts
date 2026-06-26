import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/viewer", // outil d'inspection 3D, hors index
    },
    sitemap: "https://howner.fr/sitemap.xml",
  };
}
