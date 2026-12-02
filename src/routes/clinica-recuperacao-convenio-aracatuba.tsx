import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-convenio-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "insurance"),
  component: () => <ExpansionServicePage slug="aracatuba" service="insurance" />,
});
