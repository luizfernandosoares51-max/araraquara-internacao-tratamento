import { createFileRoute } from "@tanstack/react-router";
import { ExpansionMainPage } from "@/components/expansion-city-pages";
import { expansionMainHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-de-recuperacao-em-vargem-grande-paulista-sp")({
  staticData: { sitemap: true },
  head: () => expansionMainHead("vargem-grande-paulista"),
  component: () => <ExpansionMainPage slug="vargem-grande-paulista" />,
});
