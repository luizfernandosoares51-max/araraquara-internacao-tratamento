import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-taquaritinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("taquaritinga", "rescue"),
  component: () => <RegionalServicePageView slug="taquaritinga" service="rescue" />,
});
