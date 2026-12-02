import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-alcoolismo-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "alcohol"),
  component: () => <ExpansionServicePage slug="sorocaba" service="alcohol" />,
});
