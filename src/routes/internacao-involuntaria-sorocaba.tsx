import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-involuntaria-sorocaba")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("sorocaba", "involuntary"),
  component: () => <ExpansionServicePage slug="sorocaba" service="involuntary" />,
});
