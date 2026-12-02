import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/diagnostico-duplo-saude-mental-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "dual"),
  component: () => <ExpansionServicePage slug="aracatuba" service="dual" />,
});
