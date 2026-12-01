import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/internacao-involuntaria-ibitinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibitinga", "involuntary"),
  component: () => <RegionalServicePageView slug="ibitinga" service="involuntary" />,
});
