import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-voluntaria-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "voluntary"),
  component: () => <ExpansionServicePage slug="bauru" service="voluntary" />,
});
