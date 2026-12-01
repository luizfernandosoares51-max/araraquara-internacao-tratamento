import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-porto-ferreira")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("porto-ferreira", "rescue"),
  component: () => <RegionalServicePageView slug="porto-ferreira" service="rescue" />,
});
