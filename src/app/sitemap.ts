import type { MetadataRoute } from "next";

import { servicePages } from "../content/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/orcamento", ...Object.keys(servicePages).map((slug) => `/solucoes/${slug}`)].map((path) => ({ url: `https://isl.digital${path}` }));
}
