import { createFileRoute } from "@tanstack/react-router";
import { AraraquaraSpecialtyPage } from "@/components/araraquara-specialty-page";
import { specialtyHead } from "@/lib/araraquara-specialties";

export const Route = createFileRoute("/dependencia-medicamentos-tarja-preta-araraquara")({
  staticData: { sitemap: true },
  head: () => specialtyHead("medication"),
  component: () => <AraraquaraSpecialtyPage specialty="medication" />,
});
