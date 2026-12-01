import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-taquaritinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("taquaritinga", "involuntary"),
  component: () => <RegionalServicePageView slug="taquaritinga" service="involuntary" />,
});
