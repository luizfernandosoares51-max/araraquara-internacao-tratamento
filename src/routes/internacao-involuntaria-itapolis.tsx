import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-itapolis")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("itapolis", "involuntary"),
  component: () => <RegionalServicePageView slug="itapolis" service="involuntary" />,
});
