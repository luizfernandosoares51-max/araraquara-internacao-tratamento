import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-voluntaria-vargem-grande-paulista")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("vargem-grande-paulista", "voluntary"),
  component: () => <ExpansionServicePage slug="vargem-grande-paulista" service="voluntary" />,
});
