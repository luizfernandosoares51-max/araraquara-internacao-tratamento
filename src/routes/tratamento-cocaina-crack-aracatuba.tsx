import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-cocaina-crack-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "cocaine"),
  component: () => <ExpansionServicePage slug="aracatuba" service="cocaine" />,
});
