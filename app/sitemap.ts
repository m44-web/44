import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { items } from "@/lib/data/items";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/items", "/sell", "/business", "/guide", "/contact"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
    })
  );

  const itemRoutes = items.map((item) => ({
    url: `${SITE_URL}/items/${item.id}`,
    lastModified: new Date(),
  }));

  return [...routes, ...itemRoutes];
}
