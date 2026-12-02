import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/tratamento-alcoolismo-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "alcohol"),
  component: () => <ExpansionServicePage slug="bauru" service="alcohol" />,
});
