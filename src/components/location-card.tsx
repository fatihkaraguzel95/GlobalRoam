import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating } from "@/components/star-rating";
import type { Place } from "@/types";
import { DollarSign } from "lucide-react";

interface LocationCardProps {
  place: Place;
}

export function LocationCard({ place }: LocationCardProps) {
  const PriceDisplay = () => {
    if(place.price === 'Free') return <Badge variant="secondary">Free</Badge>
    const priceLevel = place.price.length;
    return (
      <div className="flex items-center">
        {[...Array(3)].map((_, i) => (
          <DollarSign key={i} className={`h-4 w-4 ${i < priceLevel ? 'text-accent' : 'text-muted-foreground/30'}`} />
        ))}
      </div>
    )
  }

  return (
    <Link href={`/cities/${place.city.id}/places/${place.id}`} className="flex">
      <Card className="overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 w-full">
        <CardHeader className="p-0 relative">
          <Image
            src={place.images[0]}
            alt={`Photo of ${place.name}`}
            width={600}
            height={400}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={place.dataAiHints[0]}
          />
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-xl font-headline mb-2">{place.name}</CardTitle>
          <Badge variant="outline">{place.type}</Badge>
          {place.notes && (
            <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{place.notes}</p>
          )}
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center mt-auto">
          <PriceDisplay />
          {place.rating !== undefined && <StarRating rating={place.rating} />}
        </CardFooter>
      </Card>
    </Link>
  );
}
