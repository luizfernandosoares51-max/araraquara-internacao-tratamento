import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-dependencia-jovens-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "youth"),
  component: () => <ExpansionServicePage slug="sorocaba" service="youth" />,
});
