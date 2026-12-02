import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-cocaina-crack-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "cocaine"),
  component: () => <ExpansionServicePage slug="sorocaba" service="cocaine" />,
});
