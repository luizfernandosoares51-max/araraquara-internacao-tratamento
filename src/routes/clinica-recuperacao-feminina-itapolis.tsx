import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-itapolis")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("itapolis", "women"),
  component: () => <RegionalServicePageView slug="itapolis" service="women" />,
});
