import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-dependencia-jovens-vargem-grande-paulista")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("vargem-grande-paulista", "youth"),
  component: () => <ExpansionServicePage slug="vargem-grande-paulista" service="youth" />,
});
