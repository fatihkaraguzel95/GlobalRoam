import type { Country } from '@/types';

export const travelData: Country[] = [
  {
    id: 'germany',
    name: 'Germany',
    cities: [
      {
        id: 'berlin',
        name: 'Berlin',
        country: 'Germany',
        placesToVisit: [
          {
            name: 'Brandenburg Gate',
            type: 'Historical Landmark',
            price: 'Free',
            notes: 'An 18th-century neoclassical monument, one of the best-known landmarks of Germany.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'brandenburg gate',
          },
          {
            name: 'Museum Island',
            type: 'Museum Complex',
            price: '$$',
            notes: 'A complex of five internationally significant museums.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'museum island',
          },
          {
            name: 'Reichstag Building',
            type: 'Government Building',
            price: 'Free',
            notes: 'Historic government building with a modern glass dome offering 360-degree views of the city. Book in advance!',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'reichstag building',
          },
        ],
        placesToEat: [
          {
            name: 'Curry 36',
            type: 'Fast Food',
            price: '$',
            rating: 4,
            notes: 'Famous for its Currywurst, a Berlin specialty.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'currywurst food',
          },
          {
            name: 'Katz Orange',
            type: 'Modern European',
            price: '$$$',
            rating: 5,
            notes: 'Fine dining in a historic brewery building, focusing on organic, locally sourced ingredients.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'fine dining',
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
        id: 'istanbul',
        name: 'Istanbul',
        country: 'Turkey',
        placesToVisit: [
          {
            name: 'Hagia Sophia',
            type: 'Historic Mosque',
            price: '$$',
            notes: 'A marvel of architecture with a rich history as a church, mosque, and museum.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'hagia sophia',
          },
          {
            name: 'Topkapi Palace',
            type: 'Museum',
            price: '$$',
            notes: 'The main residence and administrative headquarters of the Ottoman sultans.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'topkapi palace',
          },
          {
            name: 'Grand Bazaar',
            type: 'Market',
            price: 'Free',
            notes: 'One of the largest and oldest covered markets in the world, with over 4,000 shops.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'grand bazaar',
          },
        ],
        placesToEat: [
          {
            name: 'Hafiz Mustafa 1864',
            type: 'Dessert Shop',
            price: '$$',
            rating: 5,
            notes: 'Legendary shop for traditional Turkish delights and baklava.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'turkish delight',
          },
          {
            name: 'Nusr-Et Steakhouse',
            type: 'Steakhouse',
            price: '$$$',
            rating: 5,
            notes: 'World-famous steakhouse known for its quality meat and theatrical preparation.',
            image: 'https://placehold.co/600x400.png',
            dataAiHint: 'steak dinner',
          },
        ],
      },
    ],
  },
];

export const getCountry = (id: string) => travelData.find(c => c.id === id);
export const getCity = (id: string) => {
  for (const country of travelData) {
    const city = country.cities.find(c => c.id === id);
    if (city) return city;
  }
  return undefined;
};
