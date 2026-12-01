import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { cityDirectory } from "@/lib/city-pages";
import { siteUrl } from "@/lib/site";
import {
  isSitemapRouteIncluded,
  sitemapLastmod,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path, lastmod: sitemapLastmod }));
        const cityRoute = router.routesById["/$citySlug"];

        if (isSitemapRouteIncluded(cityRoute)) {
          for (const city of cityDirectory) {
            const location = router.buildLocation({
              to: "/$citySlug",
              params: { citySlug: `clinica-de-recuperacao-em-${city.slug}` },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, "/$citySlug");
            if (path) entries.push({ path, lastmod: sitemapLastmod });
          }
        }

        if (entries.length === 0) {
          return new Response("No public pages are included in the sitemap", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }

        return new Response(sitemapXML(siteUrl, entries), {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});