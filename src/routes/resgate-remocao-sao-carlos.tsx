import { createFileRoute } from "@tanstack/react-router";
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { SaoCarlosSpecialtyPage } from "@/components/sao-carlos-specialty-page";
import { saoCarlosSpecialtyHead } from "@/lib/sao-carlos-specialties";

export const Route = createFileRoute("/resgate-remocao-sao-carlos")({
  staticData: { sitemap: true },
  head: () => withSearchText(saoCarlosSpecialtyHead("transport"), rescueCtrMetadata("São Carlos")),
  component: () => <SaoCarlosSpecialtyPage specialty="transport" />,
});
