import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/dependencia-medicamentos-tarja-preta-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "medication"),
  component: () => <ExpansionServicePage slug="bauru" service="medication" />,
});
