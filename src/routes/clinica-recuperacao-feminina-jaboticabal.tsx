import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-jaboticabal")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("jaboticabal", "women"),
  component: () => <RegionalServicePageView slug="jaboticabal" service="women" />,
});
