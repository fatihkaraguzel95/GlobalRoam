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
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center">
      <PageHeader
        title="Welcome to Global Roam"
        subtitle="Your interactive guide to the world's wonders. Select a country to begin your adventure."
      />
      <div className="w-full max-w-2xl mt-8">
        <Accordion type="single" collapsible className="w-full">
          {travelData.map((country) => (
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
      </div>
    </div>
  );
}
