import { createFileRoute } from "@tanstack/react-router";
import { ExpansionMainPage } from "@/components/expansion-city-pages";
import { expansionMainHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-de-recuperacao-em-aracatuba-sp")({
  staticData: { sitemap: true },
  head: () => expansionMainHead("aracatuba"),
  component: () => <ExpansionMainPage slug="aracatuba" />,
});
