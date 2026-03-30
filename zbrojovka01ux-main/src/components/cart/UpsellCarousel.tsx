import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface UpsellProduct {
  id: number;
  name: string;
  price: number;
}

const upsellProducts: UpsellProduct[] = [
  { id: 1, name: 'Klíčenka', price: 99 },
  { id: 2, name: 'Magnet', price: 79 },
  { id: 3, name: 'Láhev na pití', price: 249 },
  { id: 4, name: 'Vůně do auta', price: 149 },
  { id: 5, name: 'Podložka pod SPZ', price: 199 },
  { id: 6, name: 'Odznak', price: 119 },
];

const UpsellCarousel = () => {
  const { addToCart } = useCart();
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const productWidth = 144; // 120px + 24px gap
  const visibleProducts = 4.5;
  const maxScroll = Math.max(0, upsellProducts.length - Math.floor(visibleProducts));

  const scrollLeft = () => {
    setScrollPosition(prev => Math.max(0, prev - 1));
  };

  const scrollRight = () => {
    setScrollPosition(prev => Math.min(maxScroll, prev + 1));
  };

  const handleAddUpsell = (product: UpsellProduct) => {
    addToCart({
      productType: 'accessory',
      name: product.name,
      price: product.price,
      size: 'One Size',
      customization: { type: 'none' },
    });
  };

  return (
    <div className="px-6 py-6 border-t border-border">
      <h3 className="font-bold text-foreground uppercase tracking-wide mb-4">
        Nezapomeňte přidat
      </h3>

      <div className="relative">
        {/* Left Arrow */}
        {scrollPosition > 0 && (
          <button
            onClick={scrollLeft}
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center shadow-md hover:border-primary transition-colors"
            aria-label="Předchozí"
          >
            <ChevronLeft className="w-4 h-4 text-foreground" />
          </button>
        )}

        {/* Products Container */}
        <div className="overflow-hidden" ref={containerRef}>
          <div 
            className="flex gap-4 transition-transform duration-300"
            style={{ transform: `translateX(-${scrollPosition * productWidth}px)` }}
          >
            {upsellProducts.map((product) => (
              <div 
                key={product.id} 
                className="w-[120px] flex-shrink-0"
              >
                <div className="relative aspect-square bg-muted rounded-lg border border-border flex items-center justify-center mb-2 group">
                  <span className="text-xs text-muted-foreground">Produkt</span>
                  
                  {/* Add Button */}
                  <button
                    onClick={() => handleAddUpsell(product)}
                    className="absolute bottom-2 right-2 w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:opacity-90"
                    aria-label={`Přidat ${product.name}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <h4 className="text-sm font-medium text-foreground truncate">{product.name}</h4>
                <p className="text-sm font-bold text-foreground">{product.price} Kč</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        {scrollPosition < maxScroll && (
          <button
            onClick={scrollRight}
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center shadow-md hover:border-primary transition-colors"
            aria-label="Další"
          >
            <ChevronRight className="w-4 h-4 text-foreground" />
          </button>
        )}
      </div>
    </div>
  );
};

export default UpsellCarousel;
