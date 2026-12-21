import { createFileRoute, redirect } from "@tanstack/react-router";
import { legacyCityRedirects } from "@/lib/legacy-city-redirects";

export const Route = createFileRoute("/internacao-involuntaria-taquaritininga")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: legacyCityRedirects["/internacao-involuntaria-taquaritininga"], statusCode: 301 });
  },
  component: () => null,
});
