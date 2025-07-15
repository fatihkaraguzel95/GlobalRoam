'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { travelData } from '@/data/travel-data';
import { ChevronRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = travelData
    .map((country) => {
      const filteredCities = country.cities.filter((city) =>
        city.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      if (
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        filteredCities.length > 0
      ) {
        return {
          ...country,
          cities: country.name.toLowerCase().includes(searchTerm.toLowerCase())
            ? country.cities
            : filteredCities,
        };
      }
      return null;
    })
    .filter((country): country is NonNullable<typeof country> => country !== null);

  return (
    <div className="flex flex-col items-center">
      <PageHeader
        title="Welcome to Global Roam"
        subtitle="Your interactive guide to the world's wonders. Find a country or city to begin your adventure."
      />
      <div className="w-full max-w-2xl mt-8">
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for a country or city..."
            className="w-full pl-10 text-lg h-12"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredData.length > 0 ? (
          <Accordion
            type="multiple"
            className="w-full"
            defaultValue={filteredData.length > 0 && searchTerm ? filteredData.map(c => c.id) : undefined}
          >
            {filteredData.map((country) => (
              <AccordionItem key={country.id} value={country.id}>
                <AccordionTrigger className="text-2xl font-headline hover:no-underline">
                  {country.name}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-4 pt-4">
                    {country.cities.map((city) => (
                      <Link
                        href={`/cities/${city.id}`}
                        key={city.id}
                        className="block"
                      >
                        <Card className="p-4 text-left transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold">
                              {city.name}
                            </span>
                            <Button variant="ghost" size="icon">
                              <ChevronRight />
                            </Button>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
           <Card className="p-8 text-center">
            <h3 className="text-xl font-semibold">No results found</h3>
            <p className="text-muted-foreground mt-2">
              Try adjusting your search terms.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
