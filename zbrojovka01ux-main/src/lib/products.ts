// Product data for the fanshop
import derbyBrnoScarf from '@/assets/saly/derby-brno-scarf.png';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export const ALL_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export type ScarfColor = 'cervena' | 'bila' | 'modra' | 'cerna';
export type EditionType = 'all' | 'limitovane' | 'retro';

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  gender: 'muzi' | 'zeny' | 'deti' | 'vsichni' | 'nejmensi';
  dateAdded: string;
  popularity: number;
  color?: string;
  scarfColor?: ScarfColor;
  exclusive?: boolean;
  retro?: boolean;
  sizes?: ProductSize[];
  availableSizes?: ProductSize[];
  allSizes?: string[];           // All sizes including non-standard (kids: vel.128, 3-4y)
  allAvailableSizes?: string[];  // Available non-standard sizes
  image?: string;
  images?: string[];
  productSubtype?: string;
  description?: string;
  descriptionHtml?: string;
  material?: string;
  careInstructions?: string;
  productType?: 'dres' | 'cepice' | 'mikina' | 'tricko' | 'sala' | 'doplnky' | 'obleceni';
  shopifyVariantId?: string;
  stockQuantity?: number;
}

// Extended product type for listing pages with detail info
export interface CatalogProduct extends Product {
  productType: 'dres' | 'cepice' | 'mikina' | 'tricko' | 'sala' | 'doplnky' | 'obleceni';
  description: string;
  material: string;
  careInstructions: string;
}

// Generate slug from product name
export const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^\w\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/--+/g, '-') // Replace multiple hyphens with single
    .trim();
};

// Get gradient for scarf color placeholder
export const getColorGradient = (color?: ScarfColor): string => {
  switch(color) {
    case 'cervena':
      return 'linear-gradient(135deg, #DC143C 0%, #ff4d5a 100%)';
    case 'bila':
      return 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)';
    case 'modra':
      return 'linear-gradient(135deg, #155196 0%, #1e6bb8 100%)';
    case 'cerna':
      return 'linear-gradient(135deg, #000000 0%, #333333 100%)';
    default:
      return 'linear-gradient(135deg, #DC143C 0%, #ff4d5a 100%)';
  }
};

// Real product data for Šály category
export const salyProducts: Product[] = [
  {
    id: 1,
    name: "Šála FC Zbrojovka - Domácí",
    slug: "sala-fc-zbrojovka-domaci",
    price: 489,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cervena",
    exclusive: false,
    retro: false,
    dateAdded: "2024-01-15",
    popularity: 85,
  },
  {
    id: 2,
    name: "Šála Derby Brno Edition 2025",
    slug: "sala-derby-brno-edition-2025",
    price: 589,
    originalPrice: 949,
    discount: 38,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cervena",
    exclusive: true,
    retro: false,
    dateAdded: "2024-03-01",
    popularity: 98,
    image: derbyBrnoScarf,
  },
  {
    id: 3,
    name: "Šála FC Zbrojovka - Venkovní",
    slug: "sala-fc-zbrojovka-venkovni",
    price: 489,
    category: "saly",
    gender: "vsichni",
    scarfColor: "bila",
    exclusive: false,
    retro: false,
    dateAdded: "2024-01-10",
    popularity: 80,
  },
  {
    id: 4,
    name: "Šála FC Zbrojovka - 1990",
    slug: "sala-fc-zbrojovka-1990",
    price: 689,
    originalPrice: 859,
    discount: 20,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cervena",
    exclusive: false,
    retro: true,
    dateAdded: "2024-02-20",
    popularity: 95,
  },
  {
    id: 5,
    name: "Šála FC Zbrojovka - Dámská",
    slug: "sala-fc-zbrojovka-damska",
    price: 449,
    category: "saly",
    gender: "zeny",
    scarfColor: "bila",
    exclusive: false,
    retro: false,
    dateAdded: "2024-01-18",
    popularity: 75,
  },
  {
    id: 6,
    name: "Šála FC Zbrojovka - Vintage Edition",
    slug: "sala-fc-zbrojovka-vintage-edition",
    price: 489,
    category: "saly",
    gender: "muzi",
    scarfColor: "cervena",
    exclusive: false,
    retro: true,
    dateAdded: "2024-01-20",
    popularity: 82,
  },
  {
    id: 7,
    name: "Šála FC Zbrojovka - Kids",
    slug: "sala-fc-zbrojovka-kids",
    price: 349,
    category: "saly",
    gender: "deti",
    scarfColor: "modra",
    exclusive: false,
    retro: false,
    dateAdded: "2024-01-22",
    popularity: 78,
  },
  {
    id: 8,
    name: "Šála 100. Výročí Edition",
    slug: "sala-100-vyroci-edition",
    price: 789,
    category: "saly",
    gender: "vsichni",
    scarfColor: "modra",
    exclusive: true,
    retro: false,
    dateAdded: "2024-03-05",
    popularity: 99,
  },
  {
    id: 9,
    name: "Šála FC Zbrojovka - Modrá Classic",
    slug: "sala-fc-zbrojovka-modra-classic",
    price: 489,
    category: "saly",
    gender: "muzi",
    scarfColor: "modra",
    exclusive: false,
    retro: false,
    dateAdded: "2024-01-25",
    popularity: 77,
  },
  {
    id: 10,
    name: "Šála FC Zbrojovka - Winter White",
    slug: "sala-fc-zbrojovka-winter-white",
    price: 519,
    category: "saly",
    gender: "zeny",
    scarfColor: "bila",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-01",
    popularity: 74,
  },
  {
    id: 11,
    name: "Šála FC Zbrojovka - Black Edition",
    slug: "sala-fc-zbrojovka-black-edition",
    price: 539,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cerna",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-05",
    popularity: 83,
  },
  {
    id: 12,
    name: "Šála Championship Edition 2024",
    slug: "sala-championship-edition-2024",
    price: 649,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cervena",
    exclusive: true,
    retro: false,
    dateAdded: "2024-02-28",
    popularity: 96,
  },
  {
    id: 13,
    name: "Šála FC Zbrojovka - Dětská Mini",
    slug: "sala-fc-zbrojovka-detska-mini",
    price: 319,
    category: "saly",
    gender: "deti",
    scarfColor: "cervena",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-10",
    popularity: 76,
  },
  {
    id: 14,
    name: "Šála FC Zbrojovka - Red & Blue",
    slug: "sala-fc-zbrojovka-red-blue",
    price: 509,
    category: "saly",
    gender: "muzi",
    scarfColor: "modra",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-12",
    popularity: 79,
  },
  {
    id: 15,
    name: "Šála FC Zbrojovka - Ladies Premium",
    slug: "sala-fc-zbrojovka-ladies-premium",
    price: 579,
    category: "saly",
    gender: "zeny",
    scarfColor: "bila",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-15",
    popularity: 81,
  },
  {
    id: 16,
    name: "Šála Ultra Edition",
    slug: "sala-ultra-edition",
    price: 719,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cerna",
    exclusive: true,
    retro: false,
    dateAdded: "2024-03-08",
    popularity: 97,
  },
  {
    id: 17,
    name: "Šála FC Zbrojovka - Junior",
    slug: "sala-fc-zbrojovka-junior",
    price: 379,
    category: "saly",
    gender: "deti",
    scarfColor: "modra",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-18",
    popularity: 73,
  },
  {
    id: 18,
    name: "Šála FC Zbrojovka - Retro Classic",
    slug: "sala-fc-zbrojovka-retro-classic",
    price: 419,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cervena",
    exclusive: false,
    retro: true,
    dateAdded: "2024-01-08",
    popularity: 70,
  },
  {
    id: 19,
    name: "Šála FC Zbrojovka - Black & Red",
    slug: "sala-fc-zbrojovka-black-red",
    price: 529,
    category: "saly",
    gender: "muzi",
    scarfColor: "cerna",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-22",
    popularity: 84,
  },
  {
    id: 20,
    name: "Šála Playoff Edition 2025",
    slug: "sala-playoff-edition-2025",
    price: 679,
    category: "saly",
    gender: "vsichni",
    scarfColor: "bila",
    exclusive: true,
    retro: false,
    dateAdded: "2024-03-10",
    popularity: 94,
  },
  {
    id: 21,
    name: "Šála FC Zbrojovka - Women's Blue",
    slug: "sala-fc-zbrojovka-womens-blue",
    price: 459,
    category: "saly",
    gender: "zeny",
    scarfColor: "modra",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-25",
    popularity: 72,
  },
  {
    id: 22,
    name: "Šála FC Zbrojovka - Classic Black",
    slug: "sala-fc-zbrojovka-classic-black",
    price: 489,
    category: "saly",
    gender: "vsichni",
    scarfColor: "cerna",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-08",
    popularity: 80,
  },
  {
    id: 23,
    name: "Šála FC Zbrojovka - Kids Red",
    slug: "sala-fc-zbrojovka-kids-red",
    price: 339,
    category: "saly",
    gender: "deti",
    scarfColor: "cervena",
    exclusive: false,
    retro: false,
    dateAdded: "2024-02-28",
    popularity: 71,
  },
  {
    id: 24,
    name: "Šála Legend Edition",
    slug: "sala-legend-edition",
    price: 849,
    category: "saly",
    gender: "vsichni",
    scarfColor: "modra",
    exclusive: true,
    retro: false,
    dateAdded: "2024-03-15",
    popularity: 100,
  },
];

// Edition filter options
export const editionOptions = [
  { value: 'all', label: 'Všechny' },
  { value: 'limitovane', label: 'Limitované' },
  { value: 'retro', label: 'Retro' },
];

// Color filter options
export const colorOptions = [
  { value: '', label: 'Všechny' },
  { value: 'cervena', label: 'Červená' },
  { value: 'bila', label: 'Bílá' },
  { value: 'modra', label: 'Modrá' },
  { value: 'cerna', label: 'Černá' },
];

// Helper function to get Czech result text
export const getResultText = (count: number): string => {
  if (count === 1) return `${count} výsledek`;
  if (count >= 2 && count <= 4) return `${count} výsledky`;
  return `${count} výsledků`;
};

// Gender options for filter
export const genderOptions = [
  { value: '', label: 'Všechny' },
  { value: 'muzi', label: 'Muži' },
  { value: 'zeny', label: 'Ženy' },
  { value: 'deti', label: 'Děti' },
];

// Sort options
export const sortOptions = [
  { value: 'newest', label: 'Nejnovější' },
  { value: 'popular', label: 'Nejoblíbenější' },
  { value: 'price_asc', label: 'Nejlevnější' },
  { value: 'price_desc', label: 'Nejdražší' },
];

// Map URL gender param to filter value
export const mapUrlGenderToFilter = (urlGender?: string): string => {
  const mapping: Record<string, string> = {
    'muzi': 'muzi',
    'zeny': 'zeny',
    'deti': 'deti',
    'nejmensi': 'nejmensi',
  };
  return urlGender ? mapping[urlGender] || '' : '';
};
