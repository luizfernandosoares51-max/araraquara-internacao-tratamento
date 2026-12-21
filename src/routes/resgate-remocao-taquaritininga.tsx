import { createFileRoute, redirect } from "@tanstack/react-router";
import { legacyCityRedirects } from "@/lib/legacy-city-redirects";

export const Route = createFileRoute("/resgate-remocao-taquaritininga")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: legacyCityRedirects["/resgate-remocao-taquaritininga"], statusCode: 301 });
  },
  component: () => null,
});
