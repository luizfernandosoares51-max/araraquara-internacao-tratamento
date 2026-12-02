import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/dependencia-medicamentos-tarja-preta-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "medication"),
  component: () => <ExpansionServicePage slug="sorocaba" service="medication" />,
});
