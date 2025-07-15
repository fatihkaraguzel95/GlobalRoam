'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function GermanyMapInteractive() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);

  const handleCityClick = (cityId: string) => {
    router.push(`/cities/${cityId}`);
  };

  const mapPathStyles = "fill-background stroke-primary/50 stroke-1 transition-all duration-300";
  const enabledPathStyles = "cursor-pointer hover:fill-accent/80 fill-primary/20";
  const hoveredPathStyles = "fill-accent";
  
  return (
    <div className="aspect-square w-full bg-card p-4 rounded-lg shadow-lg">
      <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <title>Germany Map</title>
        {/* Placeholder states */}
        <path d="M20 10 L80 10 L90 50 L70 110 L30 110 L10 50 Z" className={mapPathStyles} />
        <path d="M20 10 L50 15 L55 45 L30 40 Z" className={mapPathStyles} />
        <path d="M50 15 L80 10 L82 48 L55 45 Z" className={mapPathStyles} />
        <path d="M30 40 L55 45 L60 70 L40 75 Z" className={mapPathStyles} />
        <path d="M55 45 L82 48 L80 75 L60 70 Z" className={mapPathStyles} />
        <path d="M40 75 L60 70 L70 110 L50 105 Z" className={mapPathStyles} />
        <path d="M60 70 L80 75 L70 110 Z" className={mapPathStyles} />
        <path d="M30 40 L10 50 L30 110 L40 75 Z" className={mapPathStyles} />

        {/* Berlin - clickable */}
        <circle
          cx="67"
          cy="46"
          r="3"
          className={cn(mapPathStyles, enabledPathStyles, hovered === 'berlin' && hoveredPathStyles)}
          onClick={() => handleCityClick('berlin')}
          onMouseEnter={() => setHovered('berlin')}
          onMouseLeave={() => setHovered(null)}
        >
          <title>Berlin</title>
        </circle>
        <text x="67" y="48" fontSize="4" textAnchor="middle" className="fill-foreground pointer-events-none">B</text>
      </svg>
    </div>
  );
}
