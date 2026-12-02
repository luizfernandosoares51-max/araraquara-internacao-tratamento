import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-idosos-vargem-grande-paulista")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("vargem-grande-paulista", "elderly"),
  component: () => <ExpansionServicePage slug="vargem-grande-paulista" service="elderly" />,
});
