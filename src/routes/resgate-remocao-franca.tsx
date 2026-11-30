import { createFileRoute } from "@tanstack/react-router";
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { FrancaSpecialtyPage } from "@/components/franca-specialty-page";
import { francaSpecialtyHead } from "@/lib/franca-specialties";

export const Route = createFileRoute("/resgate-remocao-franca")({
  staticData: { sitemap: true },
  head: () => withSearchText(francaSpecialtyHead("transport"), rescueCtrMetadata("Franca")),
  component: () => <FrancaSpecialtyPage specialty="transport" />,
});
