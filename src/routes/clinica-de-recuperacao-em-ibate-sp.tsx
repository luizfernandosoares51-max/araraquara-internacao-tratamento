import { createFileRoute } from "@tanstack/react-router";
import { CentralRegionNearbyUnits } from "@/components/central-region-units";

import { FacilityGallerySection } from "@/components/facility-gallery";
import { CityServicesSection } from "@/components/city-services-section";
import { LocalCityPageView } from "@/components/local-city-page";
import { MultidisciplinaryTeamSection } from "@/components/multidisciplinary-team";
import { localCityHead } from "@/lib/local-city-head";
import { localCityPages } from "@/lib/local-city-pages";

const city = localCityPages["ibate-sp"];

export const Route = createFileRoute("/clinica-de-recuperacao-em-ibate-sp")({
  staticData: { sitemap: true },
  head: () => localCityHead(city),
  component: IbatePage,
});

function IbatePage() {
  return <LocalCityPageView city={city} facilityLink afterContent={<><CityServicesSection slug="ibate" /><CentralRegionNearbyUnits currentPath={Route.fullPath} /></>} beforeFaq={<><FacilityGallerySection cityName={city.name} /><MultidisciplinaryTeamSection /></>} />;
}
