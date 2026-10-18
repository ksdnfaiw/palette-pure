import type { AnyRouter } from "@tanstack/react-router";
import { services, projects, articles } from "@/lib/site-data";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  type SitemapEntry,
} from "@/lib/sitemap";

// These collections are the same public, code-backed content rendered by the pages.
export function publicSitemapEntries(router: AnyRouter): SitemapEntry[] {
  const entries = sitemapStaticPaths(router).map((path) => ({ path }));
  const collections = [
    { to: "/services/$slug" as const, rows: services },
    { to: "/projects/$slug" as const, rows: projects },
    { to: "/insights/$slug" as const, rows: articles },
  ];
  for (const { to, rows } of collections) {
    if (!isSitemapRouteIncluded(router.routesById[to])) continue;
    for (const row of rows) {
      const location = router.buildLocation({
        to,
        params: { slug: row.slug },
        search: () => ({}),
        hash: "",
      });
      const path = sitemapPathForLocation(router, location, to);
      if (path) entries.push({ path });
    }
  }
  return entries;
}
