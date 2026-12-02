import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/diagnostico-duplo-saude-mental-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "dual"),
  component: () => <ExpansionServicePage slug="sorocaba" service="dual" />,
});
