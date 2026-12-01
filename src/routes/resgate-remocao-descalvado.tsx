import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-descalvado")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("descalvado", "rescue"),
  component: () => <RegionalServicePageView slug="descalvado" service="rescue" />,
});
