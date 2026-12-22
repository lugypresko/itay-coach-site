import type { MetadataRoute } from "next";

import { loadPublicationSurfaceProjection } from "@/lib/publication-surface-projection";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl();
  const projection = await loadPublicationSurfaceProjection(origin);

  return projection.sitemapPathnames.flatMap((pathname) => {
    const entry = projection.byPathname.get(pathname);
    if (!entry || !entry.lastModified) return [];

    return [{
      url: new URL(pathname, origin).toString(),
      lastModified: entry.lastModified.toISOString().slice(0, 10),
    }];
  });
}
