import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-jaboticabal")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("jaboticabal", "rescue"),
  component: () => <RegionalServicePageView slug="jaboticabal" service="rescue" />,
});
