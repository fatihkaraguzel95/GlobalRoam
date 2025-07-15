export interface Place {
  id: string;
  name: string;
  type: string;
  price: '$' | '$$' | '$$$' | 'Free';
  rating?: number; // 1-5 stars, optional (for restaurants)
  notes?: string;
  images: string[];
  dataAiHints: string[];
  mapLink?: string;
  city: {
    id: string;
    name: string;
    country: string;
  }
}

export interface City {
  id: string;
  name: string;
  country: string;
  placesToVisit: Place[];
  placesToEat: Place[];
}

export interface Country {
  id: string;
  name: string;
  cities: City[];
}
