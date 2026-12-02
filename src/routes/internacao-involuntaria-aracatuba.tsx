import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-involuntaria-aracatuba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("aracatuba", "involuntary"),
  component: () => <ExpansionServicePage slug="aracatuba" service="involuntary" />,
});
