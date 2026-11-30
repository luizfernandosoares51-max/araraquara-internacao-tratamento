import { createFileRoute } from '@tanstack/react-router';
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { AmericoSpecialtyPage } from '@/components/americo-specialty-page';
import { americoSpecialtyHead } from '@/lib/americo-specialties';
export const Route = createFileRoute('/resgate-remocao-americo-brasiliense')({
  staticData: { sitemap: true },
  head: () => withSearchText(americoSpecialtyHead('transport'), rescueCtrMetadata('Américo Brasiliense')),
  component: () => <AmericoSpecialtyPage specialty="transport" />,
});
