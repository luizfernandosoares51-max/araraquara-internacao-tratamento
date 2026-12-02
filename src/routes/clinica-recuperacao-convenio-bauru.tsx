import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-convenio-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "insurance"),
  component: () => <ExpansionServicePage slug="bauru" service="insurance" />,
});
