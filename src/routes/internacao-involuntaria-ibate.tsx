import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-ibate")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibate", "involuntary"),
  component: () => <RegionalServicePageView slug="ibate" service="involuntary" />,
});
