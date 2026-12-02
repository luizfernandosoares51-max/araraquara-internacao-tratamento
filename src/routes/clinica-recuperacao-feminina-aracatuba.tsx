import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-feminina-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "women"),
  component: () => <ExpansionServicePage slug="aracatuba" service="women" />,
});
