import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-jogos-compulsivos-apostas-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "gambling"),
  component: () => <ExpansionServicePage slug="aracatuba" service="gambling" />,
});
