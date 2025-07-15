'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function TurkeyMapInteractive() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);

  const handleCityClick = (cityId: string) => {
    router.push(`/cities/${cityId}`);
  };

  const mapPathStyles = "fill-background stroke-primary/50 stroke-0.5 transition-all duration-300";
  const enabledPathStyles = "cursor-pointer hover:fill-accent/80 fill-primary/20";
  const hoveredPathStyles = "fill-accent";

  return (
    <div className="aspect-video w-full bg-card p-4 rounded-lg shadow-lg">
      <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
        <title>Turkey Map</title>
        {/* Placeholder provinces */}
        <path d="M10 20 L 190 10 L 180 80 L 20 90 Z" className={mapPathStyles} />
        <path d="M10 20 L 80 15 L 75 50 L 15 45 Z" className={mapPathStyles} />
        <path d="M80 15 L 150 12 L 140 55 L 75 50 Z" className={mapPathStyles} />
        <path d="M150 12 L 190 10 L 180 50 L 140 55 Z" className={mapPathStyles} />
        <path d="M15 45 L 75 50 L 70 90 L 20 90 Z" className={mapPathStyles} />
        <path d="M75 50 L 140 55 L 145 85 L 70 90 Z" className={mapPathStyles} />
        <path d="M140 55 L 180 50 L 180 80 L 145 85 Z" className={mapPathStyles} />

        {/* Istanbul - clickable */}
        <circle
          cx="40"
          cy="28"
          r="4"
          className={cn(mapPathStyles, enabledPathStyles, hovered === 'istanbul' && hoveredPathStyles)}
          onClick={() => handleCityClick('istanbul')}
          onMouseEnter={() => setHovered('istanbul')}
          onMouseLeave={() => setHovered(null)}
        >
          <title>Istanbul</title>
        </circle>
        <text x="40" y="30" fontSize="4" textAnchor="middle" className="fill-foreground pointer-events-none">IST</text>
      </svg>
    </div>
  );
}
