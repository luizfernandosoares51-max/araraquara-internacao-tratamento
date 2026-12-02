import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/resgate-remocao-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "rescue"),
  component: () => <ExpansionServicePage slug="aracatuba" service="rescue" />,
});
