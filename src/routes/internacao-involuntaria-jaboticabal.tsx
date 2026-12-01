import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-jaboticabal")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("jaboticabal", "involuntary"),
  component: () => <RegionalServicePageView slug="jaboticabal" service="involuntary" />,
});
