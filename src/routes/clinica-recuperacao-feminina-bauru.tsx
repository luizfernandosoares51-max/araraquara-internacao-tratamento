import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-feminina-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "women"),
  component: () => <ExpansionServicePage slug="bauru" service="women" />,
});
