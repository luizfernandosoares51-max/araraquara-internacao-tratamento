import { createFileRoute } from '@tanstack/react-router';
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { MataoSpecialtyPage } from '@/components/matao-specialty-page';
import { mataoSpecialtyHead } from '@/lib/matao-specialties';

export const Route = createFileRoute('/resgate-remocao-matao')({
  staticData: { sitemap: true },
  head: () => withSearchText(mataoSpecialtyHead('transport'), rescueCtrMetadata('Matão')),
  component: () => <MataoSpecialtyPage specialty="transport" />,
});
