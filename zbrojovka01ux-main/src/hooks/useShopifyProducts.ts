import { useQuery } from '@tanstack/react-query';
import { storefrontApiRequest } from '@/lib/shopify';
import { ALL_PRODUCTS_QUERY, COLLECTION_PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY, type ShopifyProductNode } from '@/lib/shopify-queries';
import { mapShopifyProducts, mapShopifyProduct } from '@/lib/product-mapper';
import type { Product } from '@/lib/products';

const STALE_TIME = 5 * 60 * 1000; // 5 minutes

async function fetchAllProducts(queryFilter?: string): Promise<ShopifyProductNode[]> {
  const data = await storefrontApiRequest(ALL_PRODUCTS_QUERY, {
    first: 250,
    query: queryFilter,
  });
  return data?.data?.products?.edges?.map((e: { node: ShopifyProductNode }) => e.node) || [];
}

async function fetchCollectionProducts(handle: string): Promise<ShopifyProductNode[]> {
  const data = await storefrontApiRequest(COLLECTION_PRODUCTS_QUERY, {
    handle,
    first: 250,
  });
  return data?.data?.collectionByHandle?.products?.edges?.map((e: { node: ShopifyProductNode }) => e.node) || [];
}

async function fetchProductByHandle(handle: string): Promise<ShopifyProductNode | null> {
  const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
  return data?.data?.productByHandle || null;
}

/**
 * Fetch products from Shopify with flexible filtering.
 * - collectionHandle: fetch from a specific Shopify collection
 * - tagFilter: filter by Shopify tag (server-side query)
 * - productTypeFilter: fetch ALL products, then filter client-side by productType tag (e.g. 'dres', 'sala')
 * - queryFilter: raw Shopify query string
 * - fallbackData: mock products to use if Shopify returns nothing
 */
export function useShopifyProducts(options?: {
  collectionHandle?: string;
  queryFilter?: string;
  tagFilter?: string;
  productTypeFilter?: string;
  fallbackData?: Product[];
  enabled?: boolean;
}) {
  const { collectionHandle, queryFilter, tagFilter, productTypeFilter, fallbackData = [], enabled = true } = options || {};

  // Build Shopify query string from tag filter
  const shopifyQuery = tagFilter ? `tag:${tagFilter}` : queryFilter;

  return useQuery<Product[]>({
    queryKey: ['shopify-products', collectionHandle, shopifyQuery, productTypeFilter],
    queryFn: async () => {
      try {
        let nodes: ShopifyProductNode[];

        if (collectionHandle) {
          nodes = await fetchCollectionProducts(collectionHandle);
        } else {
          nodes = await fetchAllProducts(shopifyQuery);
        }

        if (nodes.length === 0) return fallbackData;

        let products = mapShopifyProducts(nodes);

        // Client-side filter by productType tag
        if (productTypeFilter) {
          products = products.filter(p => p.productType === productTypeFilter);
          if (products.length === 0) return fallbackData;
        }

        return products;
      } catch (error) {
        console.error('Shopify fetch failed, using fallback:', error);
        return fallbackData;
      }
    },
    staleTime: STALE_TIME,
    enabled,
    placeholderData: fallbackData.length > 0 ? fallbackData : undefined,
  });
}

/**
 * Fetch a single product by handle from Shopify.
 */
export function useShopifyProduct(handle?: string, fallbackFinder?: (slug: string) => Product | undefined) {
  return useQuery<Product | null>({
    queryKey: ['shopify-product', handle],
    queryFn: async () => {
      if (!handle) return null;
      try {
        const node = await fetchProductByHandle(handle);
        if (!node) {
          return fallbackFinder?.(handle) || null;
        }
        return mapShopifyProduct(node);
      } catch (error) {
        console.error('Shopify product fetch failed, using fallback:', error);
        return fallbackFinder?.(handle) || null;
      }
    },
    staleTime: STALE_TIME,
    enabled: !!handle,
  });
}
