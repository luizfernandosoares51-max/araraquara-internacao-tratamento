import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-voluntaria-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "voluntary"),
  component: () => <ExpansionServicePage slug="sorocaba" service="voluntary" />,
});
