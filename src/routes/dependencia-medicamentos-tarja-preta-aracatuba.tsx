import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/dependencia-medicamentos-tarja-preta-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "medication"),
  component: () => <ExpansionServicePage slug="aracatuba" service="medication" />,
});
