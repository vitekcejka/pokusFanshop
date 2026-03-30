// Maps Shopify products to the local Product interface
import type { Product, ProductSize, ScarfColor } from '@/lib/products';
import type { ShopifyProductNode } from '@/lib/shopify-queries';

const STANDARD_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

/** Strip diacritics and lowercase a string for matching */
function normalizeTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const TAG_GENDER_MAP: Record<string, Product['gender']> = {
  muzi: 'muzi',
  zeny: 'zeny',
  deti: 'deti',
  vsichni: 'vsichni',
  nejmensi: 'nejmensi',
};

const TAG_COLOR_MAP: Record<string, ScarfColor> = {
  cervena: 'cervena',
  bila: 'bila',
  modra: 'modra',
  cerna: 'cerna',
};

const TAG_PRODUCT_TYPE_MAP: Record<string, Product['productType']> = {
  dres: 'dres',
  dresy: 'dres',
  cepice: 'cepice',
  mikina: 'mikina',
  tricko: 'tricko',
  sala: 'sala',
  saly: 'sala',
  doplnky: 'doplnky',
  obleceni: 'obleceni',
};

// Map doplnky subtypes to their parent sections
const DOPLNKY_SUBTYPE_TO_SECTION: Record<string, string> = {
  ponozky: 'na-sebe', satky: 'na-sebe', sperky: 'na-sebe', naramky: 'na-sebe', pasek: 'na-sebe',
  sklenice: 'domov', osucky: 'domov', lozni: 'domov', kuchynske: 'domov', pantofle: 'domov', zupan: 'domov',
  podsedak: 'stadion', deky: 'stadion', vlajky: 'stadion', plakaty: 'stadion', mice: 'stadion',
  batohy: 'suvenyry', penezenky: 'suvenyry', lahve: 'suvenyry', klicenky: 'suvenyry', auto: 'suvenyry', 'pro-deti': 'suvenyry', propisky: 'suvenyry',
};

function parseTags(tags: string[]) {
  const normalized = tags.map(normalizeTag);

  const matchedGenders = normalized.filter(t => TAG_GENDER_MAP[t]);
  let gender: Product['gender'] = 'vsichni';
  if (matchedGenders.length === 1) {
    gender = TAG_GENDER_MAP[matchedGenders[0]]!;
  }
  // If multiple gender tags (e.g. muzi+zeny+deti), keep 'vsichni' so product appears in all filters

  let scarfColor: ScarfColor | undefined;
  for (const t of normalized) {
    if (TAG_COLOR_MAP[t]) { scarfColor = TAG_COLOR_MAP[t]; break; }
  }

  let productType: Product['productType'] | undefined;
  for (const t of normalized) {
    if (TAG_PRODUCT_TYPE_MAP[t]) { productType = TAG_PRODUCT_TYPE_MAP[t]; break; }
  }

  return {
    gender,
    scarfColor,
    exclusive: normalized.includes('limitovane'),
    retro: normalized.includes('retro'),
    isNew: normalized.includes('novinka'),
    isSale: normalized.includes('sleva'),
    productType,
    productSubtype: normalized.find(t => DOPLNKY_SUBTYPE_TO_SECTION[t] !== undefined) || 
      normalized.find(t => ['ponozky', 'satky', 'sperky', 'naramky', 'pasek', 'sklenice', 'osucky', 'lozni', 'kuchynske', 'pantofle', 'zupan', 'podsedak', 'deky', 'vlajky', 'plakaty', 'mice', 'batohy', 'penezenky', 'lahve', 'klicenky', 'auto', 'pro-deti', 'propisky'].includes(t)) ||
      normalized.find(t => ['domaci', 'venkovni', 'alternativni'].includes(t)),
  };
}

function extractGenderFromOptions(node: ShopifyProductNode): Product['gender'] | undefined {
  const genderOption = node.options.find(o => {
    const name = o.name.toLowerCase();
    return name === 'pohlaví' || name === 'pohlavi' || name === 'gender';
  });
  if (!genderOption) return undefined;

  const values = genderOption.values.map(v => v.toLowerCase());
  if (values.length === 1) {
    if (values[0] === 'děti' || values[0] === 'deti') return 'deti';
    if (values[0] === 'muži' || values[0] === 'muzi') return 'muzi';
    if (values[0] === 'ženy' || values[0] === 'zeny') return 'zeny';
  }
  return 'vsichni';
}

function isSizeOption(name: string): boolean {
  const n = name.toLowerCase();
  return n === 'size' || n === 'velikost';
}

function extractSizes(node: ShopifyProductNode): { sizes: string[]; availableSizes: string[] } {
  const sizeOption = node.options.find(o => isSizeOption(o.name));
  if (!sizeOption) return { sizes: [], availableSizes: [] };

  const allSizes = sizeOption.values.map(v => v.trim());

  const availableSizes = node.variants.edges
    .filter(v => v.node.availableForSale)
    .flatMap(v => v.node.selectedOptions
      .filter(o => isSizeOption(o.name))
      .map(o => o.value.trim())
    );

  return { sizes: allSizes, availableSizes: [...new Set(availableSizes)] };
}

function getCategoryFromType(productType?: string, tags?: string[]): string {
  const pt = productType?.toLowerCase();
  if (pt === 'dres' || tags?.includes('dresy')) return 'Dresy';
  if (pt === 'sala' || tags?.includes('saly')) return 'Šály';
  if (pt === 'cepice' || tags?.includes('cepice')) return 'Čepice';
  if (pt === 'obleceni' || pt === 'mikina' || pt === 'tricko' || tags?.includes('obleceni')) return 'Oblečení';
  if (pt === 'doplnky' || tags?.includes('doplnky')) return 'Doplňky';
  return productType || 'Ostatní';
}

// Hardcoded real inventory quantities from Shopify Admin API (for testing)
const STOCK_BY_HANDLE: Record<string, number> = {
  'detska-mikina-fczb-pruhy-cervena': 85,
  'detske-triko-fczb-pruhy-cervene': 85,
  'detsky-dres-fc-zbrojovka-brno-25-26-domaci': 0,
  'detsky-dres-puma-fczb-domaci': 10,
  'detsky-naramek-fczb-cerveny': 300,
  'basic-tricko-zbrojovka': 20,
  'dres-puma-fczb-domaci': 28,
  'klicenka-fczb-cervena': 300,
  'mikina-fczb-pruhy-cerna': 100,
  'mikina-fczb-puff-cervena': 100,
  'naramek-fczb-cerveny': 300,
  'podsedak-fczb-logo': 70,
  'sala-fczb-domaci-pruhy': 250,
  'sala-fczb-pruhovane-silenstvi': 250,
  'sala-fczb-uz-jsme-tady': 250,
  'triko-fczb-pruhy-bile': 75,
  'triko-fczb-pruhy-cerne': 101,
  'triko-fczb-pruhy-cervene': 100,
};

let idCounter = 10000;

export function mapShopifyProduct(node: ShopifyProductNode): Product {
  const price = Math.round(parseFloat(node.priceRange.minVariantPrice.amount));
  const compareAt = node.compareAtPriceRange?.maxVariantPrice
    ? Math.round(parseFloat(node.compareAtPriceRange.maxVariantPrice.amount))
    : undefined;

  const originalPrice = compareAt && compareAt > price ? compareAt : undefined;
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : undefined;

  const { sizes, availableSizes } = extractSizes(node);
  const parsed = parseTags(node.tags);
  const normalizedTags = node.tags.map(normalizeTag);

  const optionGender = extractGenderFromOptions(node);
  const gender = optionGender || parsed.gender;

  const images = node.images.edges.map(e => e.node.url);
  const firstAvailableVariant = node.variants.edges.find(v => v.node.availableForSale);

  // Use hardcoded real inventory from Shopify Admin API
  const stockQuantity = STOCK_BY_HANDLE[node.handle] ?? node.variants.edges.filter(v => v.node.availableForSale).length;

  // Separate standard sizes (XS-XXXL) from non-standard (kids: vel.128, 3-4y)
  const standardSizes = sizes.filter(s => STANDARD_SIZES.includes(s as ProductSize)) as ProductSize[];
  const standardAvailable = availableSizes.filter(s => STANDARD_SIZES.includes(s as ProductSize)) as ProductSize[];

  // For doplnky, derive the category (section) from the subtype tag
  let category = getCategoryFromType(parsed.productType, normalizedTags);
  if (parsed.productType === 'doplnky' && parsed.productSubtype) {
    const section = DOPLNKY_SUBTYPE_TO_SECTION[parsed.productSubtype];
    if (section) category = section;
  }

  return {
    id: idCounter++,
    name: node.title,
    slug: node.handle,
    price,
    originalPrice,
    discount,
    category,
    gender,
    dateAdded: node.createdAt.split('T')[0],
    popularity: 50,
    scarfColor: parsed.scarfColor,
    exclusive: parsed.exclusive,
    retro: parsed.retro,
    sizes: standardSizes.length > 0 ? standardSizes : undefined,
    availableSizes: standardAvailable.length > 0 ? standardAvailable : undefined,
    allSizes: sizes.length > 0 ? sizes : undefined,
    allAvailableSizes: availableSizes.length > 0 ? availableSizes : undefined,
    image: images[0],
    images: images.length > 0 ? images : undefined,
    productType: parsed.productType,
    productSubtype: parsed.productSubtype,
    description: node.description || undefined,
    descriptionHtml: node.descriptionHtml || undefined,
    shopifyVariantId: firstAvailableVariant?.node.id,
    stockQuantity,
  };
}

export function mapShopifyProducts(nodes: ShopifyProductNode[]): Product[] {
  return nodes.map(mapShopifyProduct);
}
