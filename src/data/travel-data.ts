import type { Country, City, Place } from '@/types';
const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

const rawData: Omit<Country, 'cities'> & { cities: (Omit<City, 'placesToVisit' | 'placesToEat'> & { placesToVisit: (Omit<Place, 'id' | 'city'> & { city?: any })[], placesToEat: (Omit<Place, 'id' | 'city'> & { city?: any })[] })[] }[] = [
  {
    id: 'germany',
    name: 'Germany',
    cities: [
      {
        id: 'braunschweig',
        name: 'Braunschweig',
        country: 'Germany',
        placesToVisit: [
          {
            name: 'Burgplatz Braunschweig',
            type: 'Historic Square',
            price: 'Free',
            notes: 'A historic square with the iconic Braunschweiger Löwe statue and surrounding historical buildings.',
            images: ['https://placehold.co/1200x800.png', 'https://placehold.co/1201x800.png', 'https://placehold.co/1202x800.png'],
            dataAiHints: ['historic square', 'braunschweig lion', 'castle square'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Burgplatz+Braunschweig',
          },
          {
            name: 'Herzog Anton Ulrich Museum',
            type: 'Art Museum',
            price: '$$',
            notes: 'One of Germany\'s oldest museums, housing a significant collection of European art.',
            images: ['https://placehold.co/1200x801.png', 'https://placehold.co/1201x801.png', 'https://placehold.co/1202x801.png'],
            dataAiHints: ['art museum', 'european art', 'gallery interior'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Herzog+Anton+Ulrich+Museum',
          },
        ],
        placesToEat: [
           {
            name: 'Mutter-Habenicht',
            type: 'German Cuisine',
            price: '$$',
            rating: 4,
            notes: 'Traditional German pub food in a historic, cozy setting.',
            images: ['https://placehold.co/1200x802.png', 'https://placehold.co/1201x802.png', 'https://placehold.co/1202x802.png'],
            dataAiHints: ['german food', 'cozy restaurant', 'pub interior'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Mutter-Habenicht+Braunschweig',
          },
        ],
      },
    ],
  },
  {
    id: 'turkey',
    name: 'Turkey',
    cities: [
      {
        id: 'trabzon',
        name: 'Trabzon',
        country: 'Turkey',
        placesToVisit: [
          {
            name: 'Sümela Monastery',
            type: 'Historic Monastery',
            price: '$$',
            notes: 'A spectacular rock-hewn monastery perched dramatically on the narrow ledge of a steep cliff.',
            images: ['https://placehold.co/1200x803.png', 'https://placehold.co/1201x803.png', 'https://placehold.co/1202x803.png'],
            dataAiHints: ['sumela monastery', 'cliff monastery', 'historic building'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Sümela+Monastery',
          },
          {
            name: 'Uzungöl',
            type: 'Natural Lake',
            price: 'Free',
            notes: 'A beautiful lake surrounded by mountains, offering stunning views and outdoor activities.',
            images: ['https://placehold.co/1200x804.png', 'https://placehold.co/1201x804.png', 'https://placehold.co/1202x804.png'],
            dataAiHints: ['uzungol lake', 'mountain landscape', 'serene nature'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Uzungöl',
          },
        ],
        placesToEat: [
          {
            name: 'Cemilusta Akçaabat Köftecisi',
            type: 'Local Cuisine',
            price: '$$',
            rating: 5,
            notes: 'Famous for its delicious Akçaabat meatballs, a regional specialty.',
            images: ['https://placehold.co/1200x805.png', 'https://placehold.co/1201x805.png', 'https://placehold.co/1202x805.png'],
            dataAiHints: ['turkish meatballs', 'local cuisine', 'restaurant food'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Cemilusta+Akçaabat+Köftecisi',
          },
        ],
      },
    ],
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    cities: [
      { 
        id: 'amsterdam', 
        name: 'Amsterdam', 
        country: 'Netherlands', 
        placesToVisit: [
          {
            name: 'Rijksmuseum',
            type: 'Art Museum',
            price: '$$',
            notes: 'Home to masterpieces by Rembrandt, Vermeer, and other Dutch masters.',
            images: ['https://placehold.co/1200x806.png', 'https://placehold.co/1201x806.png', 'https://placehold.co/1202x806.png'],
            dataAiHints: ['rijksmuseum exterior', 'art gallery', 'dutch masters'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Rijksmuseum',
          },
          {
            name: 'Anne Frank House',
            type: 'Historical Museum',
            price: '$$',
            notes: 'The house where Anne Frank wrote her famous diary while in hiding. Book tickets months in advance.',
            images: ['https://placehold.co/1200x807.png', 'https://placehold.co/1201x807.png', 'https://placehold.co/1202x807.png'],
            dataAiHints: ['anne frank', 'historic house', 'amsterdam canal'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Anne+Frank+House',
          },
          {
            name: 'Canal Cruise',
            type: 'Tour',
            price: '$$',
            notes: "Explore the city's iconic canals and historic architecture from the water.",
            images: ['https://placehold.co/1200x808.png', 'https://placehold.co/1201x808.png', 'https://placehold.co/1202x808.png'],
            dataAiHints: ['amsterdam canal', 'boat tour', 'city architecture'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Amsterdam+Canal+Cruise',
          },
        ], 
        placesToEat: [
          {
            name: 'The Pantry',
            type: 'Traditional Dutch',
            price: '$$',
            rating: 4,
            notes: 'Cozy restaurant serving classic Dutch dishes like Hutspot and Stamppot.',
            images: ['https://placehold.co/1200x809.png', 'https://placehold.co/1201x809.png', 'https://placehold.co/1202x809.png'],
            dataAiHints: ['dutch food', 'cozy restaurant', 'traditional dish'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=The+Pantry+Amsterdam',
          },
          {
            name: 'Albert Cuyp Market',
            type: 'Street Food',
            price: '$',
            rating: 5,
            notes: 'Try a fresh, warm Stroopwafel from a street vendor in this bustling market.',
            images: ['https://placehold.co/1200x810.png', 'https://placehold.co/1201x810.png', 'https://placehold.co/1202x810.png'],
            dataAiHints: ['stroopwafel food', 'street market', 'amsterdam food'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Albert+Cuyp+Market',
          },
        ] 
      },
    ],
  },
];

export const travelData: Country[] = rawData.map(country => ({
  ...country,
  cities: country.cities.map(city => {
    const cityBase = { id: city.id, name: city.name, country: city.country };
    return {
      ...city,
      placesToVisit: city.placesToVisit.map(place => ({
        ...place,
        id: slugify(place.name),
        city: cityBase,
      })),
      placesToEat: city.placesToEat.map(place => ({
        ...place,
        id: slugify(place.name),
        city: cityBase,
      })),
    }
  })
}));


export const getCountry = (id: string) => travelData.find(c => c.id === id);
export const getCity = (id: string) => {
  for (const country of travelData) {
    const city = country.cities.find(c => c.id === id);
    if (city) return city;
  }
  return undefined;
};

export const getPlaceById = (id: string) => {
  for (const country of travelData) {
    for (const city of country.cities) {
      const place = [...city.placesToVisit, ...city.placesToEat].find(p => p.id === id);
      if (place) return place;
    }
  }
  return undefined;
}
