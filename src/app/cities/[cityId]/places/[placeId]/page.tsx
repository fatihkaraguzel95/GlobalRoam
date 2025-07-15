
'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPlaceById } from '@/data/travel-data';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/star-rating';
import { DollarSign, ArrowLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function PlaceDetailsPage() {
  const params = useParams();
  const cityId = params.cityId as string;
  const placeId = params.placeId as string;
  const place = getPlaceById(placeId);

  if (!place) {
    notFound();
  }

  const PriceDisplay = () => {
    if (place.price === 'Free') return <Badge variant="secondary">Free</Badge>;
    const priceLevel = place.price.length;
    return (
      <div className="flex items-center">
        {[...Array(3)].map((_, i) => (
          <DollarSign
            key={i}
            className={`h-5 w-5 ${
              i < priceLevel ? 'text-accent' : 'text-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div>
      <Button asChild variant="outline" className="mb-8">
        <Link href={`/cities/${cityId}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {place.city.name}
        </Link>
      </Button>

      <PageHeader title={place.name} className="mb-4" />
      <div className="text-center mb-8">
        <Badge variant="outline" className="text-lg">
          {place.type}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <Carousel className="w-full">
            <CarouselContent>
              {place.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-[3/2] items-center justify-center p-0">
                         <Image
                            src={image}
                            alt={`Photo of ${place.name} ${index + 1}`}
                            width={1200}
                            height={800}
                            className="w-full h-full object-cover"
                            data-ai-hint={place.dataAiHints[index]}
                          />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              {place.notes && (
                <p className="text-lg text-muted-foreground">{place.notes}</p>
              )}
               {place.mapLink && (
                <Button asChild variant="outline" className="w-full">
                  <a href={place.mapLink} target="_blank" rel="noopener noreferrer">
                    <MapPin className="mr-2 h-4 w-4" />
                    View on Map
                  </a>
                </Button>
              )}
              <div className="flex justify-between items-center pt-4">
                <PriceDisplay />
                {place.rating !== undefined && <StarRating rating={place.rating} className="h-6 w-6" />}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
