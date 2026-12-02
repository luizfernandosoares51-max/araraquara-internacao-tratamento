import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-idosos-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "elderly"),
  component: () => <ExpansionServicePage slug="sorocaba" service="elderly" />,
});
