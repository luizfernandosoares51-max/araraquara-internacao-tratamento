import { withSearchIntent } from "@/lib/search-intent-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { RioClaroSpecialtyPage } from "@/components/rio-claro-specialty-page";
import { rioClaroSpecialtyHead } from "@/lib/rio-claro-specialties";

export const Route = createFileRoute("/resgate-remocao-rio-claro")({
  staticData: { sitemap: true },
  head: () => withSearchIntent("/resgate-remocao-rio-claro", withSearchText(rioClaroSpecialtyHead("transport"), rescueCtrMetadata("Rio Claro"))),
  component: () => <RioClaroSpecialtyPage specialty="transport" />,
});
