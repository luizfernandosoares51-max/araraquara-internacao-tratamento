import { createFileRoute } from "@tanstack/react-router";
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { AraraquaraSpecialtyPage } from "@/components/araraquara-specialty-page";
import { specialtyHead } from "@/lib/araraquara-specialties";

export const Route = createFileRoute("/resgate-remocao-araraquara")({
  staticData: { sitemap: true },
  head: () => withSearchText(specialtyHead("transport"), rescueCtrMetadata("Araraquara")),
  component: () => <AraraquaraSpecialtyPage specialty="transport" />,
});