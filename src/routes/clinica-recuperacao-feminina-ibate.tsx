import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-ibate")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibate", "women"),
  component: () => <RegionalServicePageView slug="ibate" service="women" />,
});
