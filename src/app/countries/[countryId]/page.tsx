'use client';

import { useParams, notFound } from 'next/navigation';
import { getCountry } from '@/data/travel-data';
import { PageHeader } from '@/components/page-header';
import { GermanyMapInteractive } from '@/components/maps/germany-map';
import { TurkeyMapInteractive } from '@/components/maps/turkey-map';

export default function CountryPage() {
  const params = useParams();
  const countryId = params.countryId as string;
  const country = getCountry(countryId);

  if (!country) {
    notFound();
  }

  const mapComponents: { [key: string]: React.ComponentType } = {
    germany: GermanyMapInteractive,
    turkey: TurkeyMapInteractive,
  };

  const MapComponent = mapComponents[country.id];

  return (
    <div className="flex flex-col items-center text-center">
      <PageHeader
        title={country.name}
        subtitle="Explore the regions and select a city to discover its treasures."
      />
      <div className="w-full max-w-3xl mt-8">
        {MapComponent ? <MapComponent /> : <p>Map not available for this country.</p>}
      </div>
    </div>
  );
}
