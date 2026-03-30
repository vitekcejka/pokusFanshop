import { Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '@/lib/products';

interface ProductGridProps {
  products: Product[];
  baseUrl: string;
  onResetFilters: () => void;
}

const ProductGrid = ({ products, baseUrl, onResetFilters }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <Search className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
        <h3 className="text-xl font-medium text-foreground mb-2">
          Nebyly nalezeny žádné produkty
        </h3>
        <p className="text-muted-foreground mb-6">
          Zkuste upravit filtry
        </p>
        <button
          onClick={onResetFilters}
          className="px-8 py-3 bg-primary text-primary-foreground font-extrabold uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out"
        >
          Resetovat filtry
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 justify-center" style={{ maxWidth: 'calc(4 * var(--carousel-card-width) + 3 * 24px)', margin: '0 auto' }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} baseUrl={baseUrl} />
      ))}
    </div>
  );
};

export default ProductGrid;
