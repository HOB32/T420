const originalPhoto = (index) => `./images/product-${index}.webp`;
const detailPhoto = (index) => `./images/detail-${index}.webp`;

export const categories = [
  { name: 'Drinks', photo: originalPhoto(0) },
  { name: 'Snacks', photo: './images/gummies.webp' },
  { name: 'Snack Bars', photo: originalPhoto(2) },
  { name: 'More Goodies', photo: originalPhoto(3) },
];

export const products = [
  {
    id: 'berry-calm',
    offer: { priceCents: 1799, packSize: '6 cans', available: true, sample: true },
    details: { ingredients: null, allergens: null, cbdContent: null },
    name: 'Berry Calm',
    type: 'CBD Sparkling Drink',
    categories: ['Drinks'],
    description: 'Berry-forward flavor and a light sparkling finish. Serve Berry Calm chilled, straight from the can or poured over ice.',
    photos: [originalPhoto(4), detailPhoto(1)],
    detailAlt: 'Berry Calm can with raspberries on a blush background',
    color: '#f6e2df',
    featured: true,
  },
  {
    id: 'chill-bites',
    offer: { priceCents: 899, packSize: '1 pouch', available: true, sample: true },
    details: { ingredients: null, allergens: null, cbdContent: null },
    name: 'Chill Bites',
    type: 'Fruit Gummies',
    categories: ['Snacks', 'More Goodies'],
    description: 'A colorful mix of chewy fruit gummies in a resealable pouch. Keep them handy for a sweet bite or pour some out to share.',
    photos: [originalPhoto(5), detailPhoto(2)],
    detailAlt: 'Chill Bites pouch beside colorful fruit gummies',
    color: '#e9eddb',
    featured: true,
  },
  {
    id: 'dream-berry',
    offer: { priceCents: 1799, packSize: '6 cans', available: true, sample: true },
    details: { ingredients: null, allergens: null, cbdContent: null },
    name: 'Dream Berry',
    type: 'CBD Sparkling Drink',
    categories: ['Drinks'],
    description: 'Dream Berry pairs a rounded berry flavor with a bright sparkling finish. Try it chilled alongside something salty or sweet.',
    photos: [originalPhoto(6), detailPhoto(3)],
    detailAlt: 'Dream Berry can and berries on a lavender background',
    color: '#ede6f0',
  },
  {
    id: 'chocolate-oat-bar',
    offer: { priceCents: 399, packSize: '1 bar', available: true, sample: true },
    details: { ingredients: null, allergens: null, cbdContent: null },
    name: 'Chocolate Oat Bar',
    type: 'Snack Bar',
    categories: ['Snack Bars', 'Snacks'],
    description: 'A golden oat bar studded with chocolate chips. It’s easy to pack for a day out and just as good tucked beside your afternoon drink.',
    photos: [originalPhoto(7), detailPhoto(4)],
    detailAlt: 'Sliced chocolate oat bar beside loose oats and chocolate chips',
    color: '#f4e9da',
  },
  {
    id: 'citrus-focus',
    offer: { priceCents: 1799, packSize: '6 cans', available: false, sample: true },
    details: { ingredients: null, allergens: null, cbdContent: null },
    name: 'Citrus Focus',
    type: 'CBD Sparkling Drink',
    categories: ['Drinks'],
    description: 'A crisp sparkling drink with a bright citrus flavor. Enjoy Citrus Focus chilled or pour it over ice with a slice of citrus.',
    photos: [detailPhoto(0), detailPhoto(5)],
    detailAlt: 'Citrus Focus can set beside slices of citrus fruit',
    color: '#eef0d8',
  },
];

export const productHref = (id) => `?product=${encodeURIComponent(id)}`;
export const collectionHref = (name) => `?collection=${encodeURIComponent(name)}`;
export const collectionNames = ['Best Sellers', 'All Products', ...categories.map(({ name }) => name)];

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export const formatPrice = (cents) => priceFormatter.format(cents / 100);
