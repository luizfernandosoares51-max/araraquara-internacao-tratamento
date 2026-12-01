import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/resgate-remocao-ibitinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibitinga", "rescue"),
  component: () => <RegionalServicePageView slug="ibitinga" service="rescue" />,
});
