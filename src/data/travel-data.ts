import type { Country, City, Place } from '@/types';
import kizManas from '@/image/kizmanas.jpg';
import gulbahar from '@/image/gulbahar.jpg';
import konak from '@/image/konak.jpg';
import kundur from '@/image/kundur.jpg';
import renkliCafe from '@/image/renklicafe.jpeg';
import trabzonKale from '@/image/trabzonkale.jpg';
import meydan from '@/image/meydan.jpg';
import iskender from '@/image/iskender.jpg';
import uzun1 from '@/image/uzun1.jpeg';
import uzun2 from '@/image/uzun2.png';
import maras1 from '@/image/maras1.png';
import maras2 from '@/image/maras2.jpg';
import ayasofya from '@/image/ayasofya.jpg';
import ayasofya1 from '@/image/ayasofya1.jpg';
import sumela from '@/image/sumela.jpg';
import sumela1 from '@/image/sumela2.jpg';
import uzungol from '@/image/Uzungol.jpg';
import uzungol1 from '@/image/Uzungol1.jpg';
import pilav from '@/image/pılav.jpg';
import pilav1 from '@/image/pılav1.jpg';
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
            mapLink: 'https://maps.app.goo.gl/F7fTYsvMr28C8RkR8',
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
            name: 'Trabzon Meydan ve İskenderpaşa Camii',
            type: 'Tarihi Bölge',
            price: 'Free',
            notes: 'Trabzon meydanında gezi ve Tarihi camii ziyaretini mutlaka unutmayınız',
            images: [meydan, iskender],
            dataAiHints: ['Meydan', 'İskenderpaşa Camii', 'Tarihi bina'],
            mapLink: 'https://maps.app.goo.gl/ZKvVh9AzYAkkiE3eA',
          },
          {
            name: 'Uzun Sokak',
            type: 'Tarihi Bölge',
            price: 'Free',
            notes: 'Trabzon şehrinin atar damarı olan bu sokakdan geçmeyi unutmayınız',
            images: [uzun1,uzun2],
            dataAiHints: ['Uzun Sokak'],
            mapLink: 'https://maps.app.goo.gl/q9m16gesoiDuirUb6',
          },
          {
            name: 'Maraş Caddesi',
            type: 'Popüler lokasyon',
            price: 'Free',
            notes: 'Trabzon şehrinin atar damarı olan bu sokakdan geçmeyi unutmayınız',
            images: [maras1,maras2],
            dataAiHints: ['sumela monastery', 'cliff monastery', 'historic building'],
            mapLink: 'https://maps.app.goo.gl/ty1xzaPZgZJpT7Hv5',
          },
          {
            name: 'Ayasofya Camii',
            type: 'Tarihi Bina',
            price: '$',
            notes: 'A spectacular rock-hewn monastery perched dramatically on the narrow ledge of a steep cliff.',
            images: [ayasofya,ayasofya1],
            dataAiHints: ['sumela monastery', 'cliff monastery', 'historic building'],
            mapLink: 'https://maps.app.goo.gl/mRV8njtffVcJMCCv7',
          },
          {
            name: 'Sümela Manastırı',
            type: 'Tarihi Bina',
            price: '$',
            notes: 'A spectacular rock-hewn monastery perched dramatically on the narrow ledge of a steep cliff.',
            images: [sumela,sumela1],
            dataAiHints: ['sumela monastery', 'cliff monastery', 'historic building'],
            mapLink: 'https://www.google.com/maps/search/?api=1&query=Sümela+Monastery',
          },
          {
            name: 'Uzungöl',
            type: 'Doğal Güzellik',
            price: 'Free',
            notes: 'A beautiful lake surrounded by mountains, offering stunning views and outdoor activities.',
            images: [uzungol,uzungol1],
            dataAiHints: ['Uzungöl'],
            mapLink: 'https://maps.app.goo.gl/FcUyC5HyCmfHBk7A6',
          },
        ],
        placesToEat: [
          {
            name: 'Tarihi Kalkanoğlu Pilavcısı',
            type: 'Local Cuisine',
            price: '$$',
            rating: 5,
            notes: 'Famous for its delicious Akçaabat meatballs, a regional specialty.',
            images: [pilav,pilav1],
            dataAiHints: ['turkish meatballs', 'local cuisine', 'restaurant food'],
            mapLink: 'https://maps.app.goo.gl/bVJFWVc42tMa8ibW7',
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
