import { withSearchIntent } from "@/lib/search-intent-metadata";
import { createFileRoute } from '@tanstack/react-router';
import { rescueCtrMetadata, withSearchText } from "@/lib/search-ctr-metadata";
import { RibeiraoPretoSpecialtyPage } from '@/components/ribeirao-preto-specialty-page';
import { ribeiraoSpecialtyHead } from '@/lib/ribeirao-preto-specialties';
export const Route = createFileRoute('/resgate-remocao-ribeirao-preto')({
  staticData: { sitemap: true },
  head: () => withSearchIntent("/resgate-remocao-ribeirao-preto", withSearchText(ribeiraoSpecialtyHead('transport'), rescueCtrMetadata('Ribeirão Preto'))),
  component: () => <RibeiraoPretoSpecialtyPage specialty="transport" />,
});
