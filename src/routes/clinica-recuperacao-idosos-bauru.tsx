import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-idosos-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "elderly"),
  component: () => <ExpansionServicePage slug="bauru" service="elderly" />,
});
