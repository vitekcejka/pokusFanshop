import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { storefrontApiRequest } from '@/lib/shopify';
import { mapShopifyProducts } from '@/lib/product-mapper';
import type { Product } from '@/lib/products';
import type { ShopifyProductNode } from '@/lib/shopify-queries';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SEARCH_QUERY = `
  query SearchProducts($query: String!, $first: Int!) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          handle
          description
          descriptionHtml
          createdAt
          productType
          tags
          priceRange {
            minVariantPrice { amount currencyCode }
          }
          compareAtPriceRange {
            minVariantPrice { amount currencyCode }
          }
          images(first: 1) {
            edges { node { url altText } }
          }
          variants(first: 100) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                availableForSale
                selectedOptions { name value }
              }
            }
          }
          options { name values }
        }
      }
    }
  }
`;

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      setResults([]);
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const searchProducts = useCallback(async (searchQuery: string) => {
    if (searchQuery.trim().length < 2) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const escapedQuery = searchQuery.trim().replace(/"/g, '\\"');
      const storefrontQuery = `title:*${escapedQuery}* OR tag:*${escapedQuery}*`;
      const data = await storefrontApiRequest(SEARCH_QUERY, { query: storefrontQuery, first: 12 });
      const nodes: ShopifyProductNode[] = data?.data?.products?.edges?.map((e: { node: ShopifyProductNode }) => e.node) || [];
      setResults(mapShopifyProducts(nodes));
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleInputChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchProducts(value), 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex flex-col">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Search panel */}
      <div className="relative z-10 bg-background shadow-2xl animate-in slide-in-from-top duration-200">
        <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-6">
          {/* Input row */}
          <div className="flex items-center gap-4">
            <Search className="w-6 h-6 text-muted-foreground flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Hledat produkty..."
              className="flex-1 text-xl bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
            />
            {isLoading && <Loader2 className="w-5 h-5 text-muted-foreground animate-spin flex-shrink-0" />}
            <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Zavřít">
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 max-h-[60vh] overflow-y-auto pb-4">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/produkt/${product.slug}`}
                  onClick={onClose}
                  className="group rounded-xl p-3 bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="aspect-[3/4] rounded-lg mb-3 overflow-hidden">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <span className="text-xs text-muted-foreground text-center px-2">{product.name}</span>
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-medium text-foreground truncate">{product.name}</h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-sm font-bold text-primary">{product.price.toLocaleString('cs-CZ')} Kč</span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">{product.originalPrice.toLocaleString('cs-CZ')} Kč</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* No results */}
          {query.trim().length >= 2 && !isLoading && results.length === 0 && (
            <div className="mt-6 py-8 text-center text-muted-foreground">
              Žádné produkty nenalezeny pro „{query}“
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
