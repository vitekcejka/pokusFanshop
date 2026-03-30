import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import AvailabilityIndicator from '@/components/ui/AvailabilityIndicator';

interface OutfitProduct {
  id: number;
  name: string;
  variant: string;
  price: number;
}

interface GetTheLookPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: OutfitProduct[];
}

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

const GetTheLookPanel = ({ isOpen, onClose, products }: GetTheLookPanelProps) => {
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  // Initialize sizes to XS for all products
  useEffect(() => {
    const initialSizes: Record<number, string> = {};
    products.forEach(product => {
      initialSizes[product.id] = 'XS';
    });
    setSelectedSizes(initialSizes);
  }, [products]);

  // Prevent body scroll when panel is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSizeSelect = (productId: number, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  const handleAddToBag = (product: OutfitProduct) => {
    const size = selectedSizes[product.id] || 'XS';
    addToCart({
      productType: 'accessory',
      name: product.name,
      price: product.price,
      size: size,
      customization: { type: 'none' },
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-background z-50 shadow-2xl animate-slide-in-right overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">Get The Look</h2>
            <p className="text-sm text-muted-foreground">{products.length} Items</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Close panel"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Products */}
        <div className="p-6 space-y-8">
          {products.map((product) => (
            <div key={product.id} className="border-b border-border pb-8 last:border-b-0">
              {/* Product Image & Info */}
              <div className="flex gap-4 mb-4">
                <div className="w-24 h-32 bg-muted rounded border border-border flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-muted-foreground">Produkt</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{product.variant}</p>
                  <p className="font-bold text-foreground">{product.price.toLocaleString('cs-CZ')} Kč</p>
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeSelect(product.id, size)}
                      className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                        selectedSizes[product.id] === size
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-background border border-border text-foreground hover:border-primary/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button className="text-sm text-primary hover:underline">
                  Size Guide
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                onClick={() => handleAddToBag(product)}
                className="w-full py-3 bg-primary text-primary-foreground font-bold uppercase text-sm rounded-2xl hover:bg-primary/90 transition-colors"
              >
                Přidat do košíku
              </button>
              <AvailabilityIndicator />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default GetTheLookPanel;
