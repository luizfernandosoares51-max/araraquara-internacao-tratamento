import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-dependencia-jovens-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "youth"),
  component: () => <ExpansionServicePage slug="aracatuba" service="youth" />,
});
