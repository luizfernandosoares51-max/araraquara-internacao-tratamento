import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-descalvado")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("descalvado", "women"),
  component: () => <RegionalServicePageView slug="descalvado" service="women" />,
});
