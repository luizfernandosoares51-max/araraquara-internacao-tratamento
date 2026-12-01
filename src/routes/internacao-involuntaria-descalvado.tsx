import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-descalvado")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("descalvado", "involuntary"),
  component: () => <RegionalServicePageView slug="descalvado" service="involuntary" />,
});
