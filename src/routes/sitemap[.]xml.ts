import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { SITEMAP_ORIGIN, sitemapXML } from "@/lib/sitemap";
import { publicSitemapEntries } from "@/lib/sitemap-content";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries = publicSitemapEntries(router);
        if (entries.length === 0)
          return new Response("No public pages included", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        return new Response(sitemapXML(SITEMAP_ORIGIN, entries), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
