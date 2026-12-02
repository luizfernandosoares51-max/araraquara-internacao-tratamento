import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-recuperacao-idosos-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "elderly"),
  component: () => <ExpansionServicePage slug="aracatuba" service="elderly" />,
});
