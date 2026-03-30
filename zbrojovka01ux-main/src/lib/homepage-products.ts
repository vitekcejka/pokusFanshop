// Homepage featured products data
import domaciDresImg from '@/assets/novinky/domaci-dres.png';
import venkovniDresImg from '@/assets/novinky/venkovni-dres.png';
import cepiceLogoImg from '@/assets/novinky/cepice-logo.png';
import mikinaFanImg from '@/assets/novinky/mikina-fan.png';
import trickoClassicImg from '@/assets/novinky/tricko-classic.png';
import golmanskyDresImg from '@/assets/novinky/golmansky-dres.png';
import detskyDresImg from '@/assets/novinky/detsky-dres.png';

import type { ProductSize } from './products';

export type ProductType = 'dres' | 'cepice' | 'mikina' | 'tricko' | 'sala' | 'doplnky';

const SZ: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export interface HomepageProduct {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  sizes?: ProductSize[];
  availableSizes?: ProductSize[];
  image?: string;
  productType: ProductType;
  category: string;
  description: string;
  material: string;
  careInstructions: string;
  exclusive?: boolean;
  retro?: boolean;
  jerseyType?: 'domaci' | 'venkovni' | 'alternativni';
  jerseyGender?: 'muzi' | 'zeny' | 'deti';
}

export const homepageProducts: HomepageProduct[] = [
  {
    id: 101, name: 'Domácí dres 2024/25', slug: 'domaci-dres-2024-25', price: 1799,
    sizes: SZ, availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: domaciDresImg, productType: 'dres', category: 'Dresy',
    jerseyType: 'domaci', jerseyGender: 'muzi',
    description: 'Oficiální domácí dres FC Zbrojovka Brno pro sezónu 2024/25. Dres v tradičních červených barvách s moderním designem a kvalitním zpracováním. Vyrobený z prodyšného materiálu pro maximální komfort při nošení na stadionu i v běžném životě.',
    material: '100% polyester, Dri-FIT technologie',
    careInstructions: 'Prát v pračce na 30°C, nesušit v sušičce, nežehlit potisk',
  },
  {
    id: 102, name: 'Venkovní dres 2024/25', slug: 'venkovni-dres-2024-25', price: 1799,
    sizes: SZ, availableSizes: ['S', 'M', 'L', 'XL'],
    image: venkovniDresImg, productType: 'dres', category: 'Dresy',
    jerseyType: 'venkovni', jerseyGender: 'muzi',
    description: 'Oficiální venkovní dres FC Zbrojovka Brno pro sezónu 2024/25. Elegantní design v bílé barvě s červenými detaily.',
    material: '100% polyester, Dri-FIT technologie',
    careInstructions: 'Prát v pračce na 30°C, nesušit v sušičce, nežehlit potisk',
  },
  {
    id: 104, name: 'Čepice Logo', slug: 'cepice-logo', price: 349,
    image: cepiceLogoImg, productType: 'cepice', category: 'Čepice',
    description: 'Zimní čepice s vyšitým logem FC Zbrojovka Brno.',
    material: '100% akryl', careInstructions: 'Ruční praní, nesušit v sušičce',
  },
  {
    id: 105, name: 'Mikina Fan', slug: 'mikina-fan', price: 1299,
    sizes: SZ, availableSizes: ['M', 'L', 'XL', 'XXL'],
    image: mikinaFanImg, productType: 'mikina', category: 'Oblečení',
    description: 'Pohodlná mikina pro fanoušky FC Zbrojovka Brno. Měkká vnitřní fleecová vrstva zajistí teplo a pohodlí.',
    material: '80% bavlna, 20% polyester',
    careInstructions: 'Prát v pračce na 40°C, lze sušit v sušičce na nízký stupeň',
  },
  {
    id: 106, name: 'Tričko Classic', slug: 'tricko-classic', price: 599,
    sizes: SZ, availableSizes: ['S', 'M', 'L'],
    image: trickoClassicImg, productType: 'tricko', category: 'Oblečení',
    description: 'Klasické tričko s potiskem FC Zbrojovka Brno.',
    material: '100% bavlna, 180 g/m²',
    careInstructions: 'Prát v pračce na 40°C, nežehlit potisk',
  },
  {
    id: 107, name: 'Alternativní dres', slug: 'alternativni-dres', price: 1899,
    sizes: SZ, availableSizes: ['M', 'L', 'XL'],
    image: golmanskyDresImg, productType: 'dres', category: 'Dresy',
    jerseyType: 'alternativni', jerseyGender: 'muzi',
    description: 'Alternativní dres FC Zbrojovka Brno s unikátním designem.',
    material: '100% polyester, Dri-FIT technologie',
    careInstructions: 'Prát v pračce na 30°C, nesušit v sušičce, nežehlit potisk',
  },
  {
    id: 108, name: 'Dětský dres', slug: 'detsky-dres', price: 1499,
    sizes: SZ, availableSizes: ['XS', 'S', 'M'],
    image: detskyDresImg, productType: 'dres', category: 'Dresy',
    jerseyType: 'domaci', jerseyGender: 'deti',
    description: 'Dětský dres FC Zbrojovka Brno pro mladé fanoušky.',
    material: '100% polyester, Dri-FIT technologie',
    careInstructions: 'Prát v pračce na 30°C, nesušit v sušičce, nežehlit potisk',
  },
];

// Sale/recommended products data
export const saleProducts: HomepageProduct[] = [
  {
    id: 201, name: 'Dres Retro 2022', slug: 'dres-retro-2022', price: 1299, originalPrice: 1799, discount: 28,
    sizes: SZ, availableSizes: ['M', 'L', 'XL'],
    productType: 'dres', category: 'Dresy', retro: true,
    description: 'Retro dres FC Zbrojovka Brno z roku 2022.',
    material: '100% polyester', careInstructions: 'Prát v pračce na 30°C, nesušit v sušičce, nežehlit potisk',
  },
  {
    id: 202, name: 'Mikina Classic', slug: 'mikina-classic', price: 999, originalPrice: 1499, discount: 33,
    sizes: SZ, availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    productType: 'mikina', category: 'Oblečení',
    description: 'Klasická mikina FC Zbrojovka Brno z předchozí kolekce.',
    material: '80% bavlna, 20% polyester',
    careInstructions: 'Prát v pračce na 40°C, lze sušit v sušičce na nízký stupeň',
  },
  {
    id: 204, name: 'Čepice Zimní', slug: 'cepice-zimni', price: 299, originalPrice: 449, discount: 33,
    productType: 'cepice', category: 'Čepice',
    description: 'Zimní čepice FC Zbrojovka Brno z předchozí sezóny.',
    material: '100% akryl', careInstructions: 'Ruční praní, nesušit v sušičce',
  },
  {
    id: 205, name: 'Tričko 2023', slug: 'tricko-2023', price: 449, originalPrice: 699, discount: 36,
    sizes: SZ, availableSizes: ['S', 'M', 'L'],
    productType: 'tricko', category: 'Oblečení',
    description: 'Tričko FC Zbrojovka Brno z kolekce 2023.',
    material: '100% bavlna, 180 g/m²', careInstructions: 'Prát v pračce na 40°C, nežehlit potisk',
  },
  {
    id: 207, name: 'Ponožky Set', slug: 'ponozky-set', price: 199, originalPrice: 299, discount: 33,
    productType: 'cepice', category: 'Doplňky',
    description: 'Sada ponožek FC Zbrojovka Brno.',
    material: '80% bavlna, 15% polyamid, 5% elastan', careInstructions: 'Prát v pračce na 40°C',
  },
  {
    id: 208, name: 'Kšiltovka Logo', slug: 'ksiltovka-logo', price: 249, originalPrice: 399, discount: 38,
    productType: 'cepice', category: 'Čepice',
    description: 'Kšiltovka s vyšitým logem FC Zbrojovka Brno.',
    material: '100% bavlna', careInstructions: 'Ruční praní, nesušit v sušičce',
  },
];

// Find any product by slug (searches both homepage and sale products)
export const findHomepageProduct = (slug: string): HomepageProduct | undefined => {
  return homepageProducts.find(p => p.slug === slug) || saleProducts.find(p => p.slug === slug);
};