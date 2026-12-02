import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-jogos-compulsivos-apostas-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "gambling"),
  component: () => <ExpansionServicePage slug="sorocaba" service="gambling" />,
});
