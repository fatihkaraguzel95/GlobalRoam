
'use client';

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { getCity } from '@/data/travel-data';
import { PageHeader } from '@/components/page-header';
import { LocationCard } from '@/components/location-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CityPage() {
  const params = useParams();
  const cityId = params.cityId as string;
  const city = getCity(cityId);

  if (!city) {
    notFound();
  }

  return (
    <div>
      <Button asChild variant="outline" className="mb-8">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <PageHeader
        title={city.name}
        subtitle={`Discover the best places to visit and eat in ${city.name}, ${city.country}.`}
      />

      <section className="my-12">
        <h2 className="text-3xl font-bold font-headline mb-6 text-center">Places to Visit</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {city.placesToVisit.map((place) => (
            <LocationCard key={place.name} place={place} />
          ))}
        </div>
      </section>

      <section className="my-12">
        <h2 className="text-3xl font-bold font-headline mb-6 text-center">Places to Eat</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {city.placesToEat.map((place) => (
            <LocationCard key={place.name} place={place} />
          ))}
        </div>
      </section>
    </div>
  );
}
