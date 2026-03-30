import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
}

const relatedProducts: Product[] = [
  { id: 1, name: 'Venkovní dres 2024/25', price: 1799 },
  { id: 2, name: 'Šála Premium', price: 499 },
  { id: 3, name: 'Čepice Logo', price: 349 },
  { id: 4, name: 'Mikina Fan', price: 1299 },
  { id: 5, name: 'Tričko Classic', price: 599 },
  { id: 6, name: 'Ponožky FC Zbrojovka', price: 249 },
];

const formatPrice = (price: number) => {
  return price.toLocaleString('cs-CZ') + ' Kč';
};

const ProductCard = ({ product }: { product: Product }) => (
  <div className="flex-shrink-0 w-64 border border-border rounded-lg overflow-hidden bg-card cursor-pointer group">
    <div className="aspect-[3/4] overflow-hidden">
      <div className="w-full h-full bg-muted flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <span className="text-muted-foreground text-sm">Produkt</span>
      </div>
    </div>
    <div className="p-4">
      <h3 className="font-medium text-card-foreground text-sm mb-2 truncate">{product.name}</h3>
      <p className="font-bold text-foreground">{formatPrice(product.price)}</p>
    </div>
  </div>
);

const RelatedProductsCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 272; // card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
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

          {/* Products - No "Zobrazit více" button */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedProductsCarousel;
