import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-feminina-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "women"),
  component: () => <ExpansionServicePage slug="sorocaba" service="women" />,
});
