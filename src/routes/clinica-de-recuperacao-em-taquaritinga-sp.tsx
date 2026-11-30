import { createFileRoute } from "@tanstack/react-router";
import { CentralRegionNearbyUnits } from "@/components/central-region-units";

import { FacilityGallerySection } from "@/components/facility-gallery";
import { LocalCityPageView } from "@/components/local-city-page";
import { localCityHead } from "@/lib/local-city-head";
import { localCityPages } from "@/lib/local-city-pages";

const city = localCityPages["taquaritinga-sp"];

export const Route = createFileRoute("/clinica-de-recuperacao-em-taquaritinga-sp")({
  staticData: { sitemap: true },
  head: () => localCityHead(city),
  component: TaquaritingaPage,
});

function TaquaritingaPage() {
  return <LocalCityPageView city={city} facilityLink afterContent={<CentralRegionNearbyUnits currentPath={Route.fullPath} />} beforeFaq={<FacilityGallerySection cityName={city.name} />} />;
}
