import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/orcamento"].map((path) => ({ url: `https://isl.digital${path}` }));
}
