import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-cocaina-crack-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "cocaine"),
  component: () => <ExpansionServicePage slug="bauru" service="cocaine" />,
});
