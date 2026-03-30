import { Product, EditionType } from './products';

export interface EditionOption {
  value: EditionType;
  label: string;
}

/**
 * Compute which edition filter options should be shown
 * based on the actual products in the listing.
 * Returns empty array if no special editions exist.
 */
export const getAvailableEditions = (products: Pick<Product, 'exclusive' | 'retro'>[]): EditionOption[] => {
  const hasExclusive = products.some(p => p.exclusive === true);
  const hasRetro = products.some(p => p.retro === true);

  const options: EditionOption[] = [];
  if (hasExclusive) options.push({ value: 'limitovane', label: 'Limitované' });
  if (hasRetro) options.push({ value: 'retro', label: 'Retro' });

  return options;
};
