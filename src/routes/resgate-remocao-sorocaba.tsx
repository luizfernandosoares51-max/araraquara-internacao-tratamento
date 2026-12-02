import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/resgate-remocao-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "rescue"),
  component: () => <ExpansionServicePage slug="sorocaba" service="rescue" />,
});
