import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { salyProducts, getColorGradient, ScarfColor } from '@/lib/products';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  scarfColor?: ScarfColor;
  exclusive?: boolean;
}

const formatPrice = (price: number) => {
  return price.toLocaleString('cs-CZ') + ' Kč';
};

const ProductCard = ({ product, onNavigate }: { product: Product; onNavigate: (slug: string) => void }) => {
  const isExclusive = product.exclusive === true;
  
  return (
    <button
      onClick={() => onNavigate(product.slug)}
      className={`flex-shrink-0 w-64 rounded-lg overflow-hidden bg-card cursor-pointer text-left group relative ${
        isExclusive 
          ? 'border-2 border-secondary' 
          : 'border border-border'
      }`}
    >
      {/* Exclusive diagonal stripe badge */}
      {isExclusive && (
        <div 
          className="absolute top-8 -right-14 z-10 px-20 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45"
          style={{
            background: 'linear-gradient(135deg, #155196 0%, #1e6bb8 100%)',
            boxShadow: '0 2px 8px rgba(21, 81, 150, 0.4)',
          }}
        >
          LIMITOVANÁ EDICE
        </div>
      )}
      
      <div className="aspect-[3/4] overflow-hidden">
        <div 
          className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: getColorGradient(product.scarfColor) }}
        >
          <span className={`text-sm text-center px-4 ${
            product.scarfColor === 'bila' ? 'text-foreground/60' : 'text-white/80'
          }`}>
            {product.name}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-card-foreground text-sm mb-2 truncate">{product.name}</h3>
        <p className="font-bold text-primary">{formatPrice(product.price)}</p>
      </div>
    </button>
  );
};

interface ScarfRelatedProductsProps {
  currentProductId?: number;
}

const ScarfRelatedProducts = ({ currentProductId }: ScarfRelatedProductsProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Get related products (exclude current product, mix of categories)
  const relatedProducts = salyProducts
    .filter(p => p.id !== currentProductId)
    .slice(0, 6);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 272; // card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleNavigate = (slug: string) => {
    navigate(`/saly/produkt/${slug}`);
  };

  return (
    <section className="py-12 bg-background">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <h2 className="text-2xl font-bold text-foreground uppercase tracking-wide mb-8 text-center">
          Mohlo by se vám hodit
        </h2>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors"
            aria-label="Předchozí"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors"
            aria-label="Další"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Products Carousel */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {relatedProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={handleNavigate}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScarfRelatedProducts;
