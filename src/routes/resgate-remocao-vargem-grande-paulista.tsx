import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/resgate-remocao-vargem-grande-paulista")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("vargem-grande-paulista", "rescue"),
  component: () => <ExpansionServicePage slug="vargem-grande-paulista" service="rescue" />,
});
