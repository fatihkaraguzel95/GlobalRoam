import type { Country, City, Place } from '@/types';

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

const rawData: Omit<Country, 'cities'> & { cities: (Omit<City, 'placesToVisit' | 'placesToEat'> & { placesToVisit: Omit<Place, 'id' | 'city'>[], placesToEat: Omit<Place, 'id' | 'city'>[] })[] }[] = [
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
            notes: 'A historic square with the Dankwarderode Castle and St. Blasius Cathedral.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'braunschweig castle',
          },
          {
            name: 'Herzog Anton Ulrich Museum',
            type: 'Art Museum',
            price: '$$',
            notes: "One of Germany's oldest museums, known for its extensive collection of European masters.",
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'art museum',
          },
        ],
        placesToEat: [
          {
            name: 'Mutter Habenicht',
            type: 'Traditional German',
            price: '$$',
            rating: 4,
            notes: 'Serves hearty, traditional German cuisine in a rustic setting.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'german food',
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
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'sumela monastery',
          },
          {
            name: 'Uzungöl',
            type: 'Natural Lake',
            price: 'Free',
            notes: 'A beautiful lake surrounded by mountains, offering stunning views and outdoor activities.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'mountain lake',
          },
        ],
        placesToEat: [
          {
            name: 'Cemilusta Akçaabat Köftecisi',
            type: 'Local Cuisine',
            price: '$$',
            rating: 5,
            notes: 'Famous for its delicious Akçaabat meatballs, a regional specialty.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'turkish meatballs',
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
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'rijksmuseum building',
          },
          {
            name: 'Anne Frank House',
            type: 'Historical Museum',
            price: '$$',
            notes: 'The house where Anne Frank wrote her famous diary while in hiding. Book tickets months in advance.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'historic house',
          },
          {
            name: 'Canal Cruise',
            type: 'Tour',
            price: '$$',
            notes: 'Explore the city\'s iconic canals and historic architecture from the water.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'amsterdam canal',
          },
        ], 
        placesToEat: [
          {
            name: 'The Pantry',
            type: 'Traditional Dutch',
            price: '$$',
            rating: 4,
            notes: 'Cozy restaurant serving classic Dutch dishes like Hutspot and Stamppot.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'dutch food',
          },
          {
            name: 'Albert Cuyp Market',
            type: 'Street Food',
            price: '$',
            rating: 5,
            notes: 'Try a fresh, warm Stroopwafel from a street vendor in this bustling market.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'stroopwafel food',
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
