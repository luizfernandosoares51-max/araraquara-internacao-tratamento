import { createFileRoute } from "@tanstack/react-router";
import { ExpansionServicePage } from "@/components/expansion-city-pages";
import { expansionServiceHead } from "@/lib/expansion-cities";

export const Route = createFileRoute("/internacao-involuntaria-bauru")({
  staticData: { sitemap: true },
  head: () => expansionServiceHead("bauru", "involuntary"),
  component: () => <ExpansionServicePage slug="bauru" service="involuntary" />,
});
