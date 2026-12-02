import { products } from './products';

export const categories = [
  {
    slug: 'running',
    name: 'Running',
    blurb: 'Light, fast, honest about mileage.',
    image: { id: '1726133731483-d4b8bcabeb43', alt: 'Slate running shoe with a sculpted white midsole' },
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    blurb: 'Made for pavement, not podiums.',
    image: { id: '1645784127380-77aeb81be500', alt: 'Off-white knit sneakers inside an ochre box' },
  },
  {
    slug: 'basketball',
    name: 'Basketball',
    blurb: 'Built for hard floors and harder landings.',
    image: { id: '1631984564919-1f6b2313a71c', alt: 'Black mid-cut basketball shoes with orange laces' },
  },
  {
    slug: 'trail',
    name: 'Trail',
    blurb: 'Grip first. Everything else second.',
    image: { id: '1663000126027-489944d0086b', alt: 'Hands lacing a leather hiker on a mossy rock' },
  },
];

export function countInCategory(slug) {
  return products.filter((p) => p.category === slug).length;
}

export const categoryIndex = (slug) => categories.findIndex((c) => c.slug === slug) + 1;
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
