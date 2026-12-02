import { createFileRoute } from "@tanstack/react-router";
import { ExpansionMainPage } from "@/components/expansion-city-pages";
import { expansionMainHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/clinica-de-recuperacao-em-sorocaba-sp")({
  staticData: { sitemap: true },
  head: () => expansionMainHead("sorocaba"),
  component: () => <ExpansionMainPage slug="sorocaba" />,
});
