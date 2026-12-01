import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-itapolis")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("itapolis", "rescue"),
  component: () => <RegionalServicePageView slug="itapolis" service="rescue" />,
});
