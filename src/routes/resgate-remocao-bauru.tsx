import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/resgate-remocao-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "rescue"),
  component: () => <ExpansionServicePage slug="bauru" service="rescue" />,
});
