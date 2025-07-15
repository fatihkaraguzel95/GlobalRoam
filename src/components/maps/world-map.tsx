'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function WorldMapInteractive() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);

  const countries = {
    'DE': { id: 'germany', name: 'Germany' },
    'TR': { id: 'turkey', name: 'Turkey' },
  };

  const handleCountryClick = (countryId: string) => {
    router.push(`/countries/${countryId}`);
  };

  const mapPathStyles = "fill-background stroke-primary/50 stroke-2 transition-all duration-300";
  const enabledPathStyles = "cursor-pointer hover:fill-accent/80 fill-primary/20";
  const hoveredPathStyles = "fill-accent";

  return (
    <div className="aspect-video w-full bg-card p-4 rounded-lg shadow-lg">
      <svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg">
        <title>World Map</title>
        {/* Placeholder for other countries */}
        <path d="M10,10 h980 v480 h-980 z" className="fill-background" />

        {/* Simplified Continents for context */}
        <path d="M100 100 L 300 50 L 450 150 L 300 250 L 100 200 Z" className={mapPathStyles} /> {/* North America */}
        <path d="M150 280 L 300 270 L 350 380 L 200 400 Z" className={mapPathStyles} /> {/* South America */}
        <path d="M700 80 L 850 50 L 950 150 L 800 200 Z" className={mapPathStyles} /> {/* Asia */}
        <path d="M400 280 L 600 270 L 650 420 L 450 450 Z" className={mapPathStyles} /> {/* Africa */}
        <path d="M750 300 L 900 280 L 950 380 L 800 400 Z" className={mapPathStyles} /> {/* Australia */}

        {/* Germany (Europe) */}
        <path
          id="DE"
          d="M500 150 L 550 140 L 560 180 L 510 190 Z"
          className={cn(mapPathStyles, enabledPathStyles, hovered === 'DE' && hoveredPathStyles)}
          onClick={() => handleCountryClick(countries['DE'].id)}
          onMouseEnter={() => setHovered('DE')}
          onMouseLeave={() => setHovered(null)}
        >
          <title>Germany</title>
        </path>

        {/* Turkey (Asia/Europe) */}
        <path
          id="TR"
          d="M600 180 L 650 170 L 660 210 L 610 220 Z"
          className={cn(mapPathStyles, enabledPathStyles, hovered === 'TR' && hoveredPathStyles)}
          onClick={() => handleCountryClick(countries['TR'].id)}
          onMouseEnter={() => setHovered('TR')}
          onMouseLeave={() => setHovered(null)}
        >
          <title>Turkey</title>
        </path>
      </svg>
    </div>
  );
}
