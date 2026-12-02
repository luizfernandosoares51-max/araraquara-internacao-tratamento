import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-convenio-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "insurance"),
  component: () => <ExpansionServicePage slug="sorocaba" service="insurance" />,
});
