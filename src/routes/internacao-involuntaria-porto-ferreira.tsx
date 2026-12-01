import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-porto-ferreira")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("porto-ferreira", "involuntary"),
  component: () => <RegionalServicePageView slug="porto-ferreira" service="involuntary" />,
});
