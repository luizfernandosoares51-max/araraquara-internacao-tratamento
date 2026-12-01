import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-ibate")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibate", "rescue"),
  component: () => <RegionalServicePageView slug="ibate" service="rescue" />,
});
