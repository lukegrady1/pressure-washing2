import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { TOWNS } from "@/lib/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticRoutes = [
    "",
    "/services",
    "/results",
    "/reviews",
    "/service-area",
    "/about",
    "/free-quote",
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  for (const s of SERVICES) {
    routes.push({
      url: `${base}/services/${s.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const t of TOWNS) {
    routes.push({
      url: `${base}/service-area/${t.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return routes;
}
