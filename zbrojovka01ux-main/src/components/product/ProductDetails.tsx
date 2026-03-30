import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import AvailabilityIndicator from '@/components/ui/AvailabilityIndicator';
import SizeGuideSheet from '@/components/product/SizeGuideSheet';
import { ChevronDown } from 'lucide-react';
import type { ProductSize } from '@/lib/products';

interface ProductDetailsProps {
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  sizes?: ProductSize[];
  availableSizes?: ProductSize[];
  allSizes?: string[];
  allAvailableSizes?: string[];
  productType: string;
  description?: string;
  descriptionHtml?: string;
  material?: string;
  careInstructions?: string;
  stockQuantity?: number;
}

const ALL_STANDARD_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const ProductDetails = ({ name, price, originalPrice, image, sizes, availableSizes, allSizes, allAvailableSizes, productType, description, descriptionHtml, material, careInstructions, stockQuantity }: ProductDetailsProps) => {
  const { addToCart } = useCart();
  
  // Determine which size system to use
  const hasStandardSizes = sizes && sizes.length > 0;
  const hasNonStandardSizes = !hasStandardSizes && allSizes && allSizes.length > 0;
  const hasSizes = hasStandardSizes || hasNonStandardSizes;

  const standardAvailable = availableSizes || sizes || [];
  const nonStandardAvailable = allAvailableSizes || allSizes || [];

  const initialSize = hasStandardSizes
    ? standardAvailable[0] || null
    : hasNonStandardSizes
    ? nonStandardAvailable[0] || null
    : null;

  const [selectedSize, setSelectedSize] = useState<string | null>(initialSize);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [descOpen, setDescOpen] = useState(false);

  const getCartProductType = () => {
    if (productType === 'dres') return 'jersey';
    if (productType === 'sala') return 'scarf';
    return 'scarf';
  };

  const handleAddToCart = () => {
    addToCart({
      productType: getCartProductType(),
      name,
      price,
      size: hasSizes ? (selectedSize || 'Univerzální velikost') : 'Univerzální velikost',
      customization: { type: 'none' },
      image,
    });
  };

  return (
    <div className="py-4">
      <h1 className="text-3xl font-bold text-foreground mb-4">{name}</h1>

      <div className="flex items-baseline gap-3 mb-8">
        <span className="text-2xl font-bold text-primary">
          {price.toLocaleString('cs-CZ')} Kč
        </span>
        {originalPrice && (
          <span className="text-lg text-muted-foreground line-through">
            {originalPrice.toLocaleString('cs-CZ')} Kč
          </span>
        )}
      </div>

      {/* Size Selector */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-muted-foreground">
            Velikost:
          </label>
          {hasSizes && (
            <button
              onClick={() => setSizeGuideOpen(true)}
              className="text-sm font-medium text-primary hover:underline cursor-pointer"
            >
              Tabulka velikostí
            </button>
          )}
        </div>

        {hasStandardSizes ? (
          /* Standard 6-button grid for XS-XXL */
          <div className="grid grid-cols-6 gap-2">
            {ALL_STANDARD_SIZES.map((size) => {
              const sizeAvailable = standardAvailable.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => sizeAvailable && setSelectedSize(size)}
                  disabled={!sizeAvailable}
                  className={`py-3 rounded-2xl border-2 font-medium text-center transition-all duration-200 ease-out ${
                    !sizeAvailable
                      ? 'border-border/40 bg-muted/50 text-muted-foreground/40 cursor-not-allowed line-through'
                      : selectedSize === size
                      ? 'border-primary bg-primary/10 text-primary hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'
                      : 'border-border text-foreground hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        ) : hasNonStandardSizes ? (
          /* Dynamic grid for non-standard sizes (kids: vel.128, 3-4y, etc.) */
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${allSizes!.length}, 1fr)` }}>
            {allSizes!.map((size) => {
              const sizeAvailable = nonStandardAvailable.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => sizeAvailable && setSelectedSize(size)}
                  disabled={!sizeAvailable}
                  className={`py-3 px-1 rounded-2xl border-2 font-medium text-center text-sm transition-all duration-200 ease-out ${
                    !sizeAvailable
                      ? 'border-border/40 bg-muted/50 text-muted-foreground/40 cursor-not-allowed line-through'
                      : selectedSize === size
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-foreground hover:border-primary/50'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="bg-muted px-4 py-3 rounded-2xl">
            <span className="text-foreground">Univerzální velikost</span>
          </div>
        )}
      </div>

      <Button
        onClick={handleAddToCart}
        className="w-full py-6 text-lg font-bold uppercase bg-cta hover:bg-cta-hover text-cta-foreground"
      >
        Přidat do košíku
      </Button>
      <AvailabilityIndicator stockQuantity={stockQuantity} />

      {(description || descriptionHtml) && (
        <button
          onClick={() => setDescOpen(!descOpen)}
          className="w-full mt-4 flex items-center justify-between py-4 px-0 border-t border-border text-left"
        >
          <span className="text-sm font-bold text-foreground uppercase tracking-wide">Popis produktu</span>
          <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${descOpen ? 'rotate-180' : ''}`} />
        </button>
      )}
      {descOpen && (description || descriptionHtml) && (
        <div className="pb-4 text-sm text-muted-foreground leading-relaxed border-b border-border">
          {descriptionHtml ? (
            <div dangerouslySetInnerHTML={{ __html: descriptionHtml }} className="mb-4 [&_p]:mb-2" />
          ) : (
            <p className="mb-4">{description}</p>
          )}
          {material && (
            <p>
              <strong className="text-foreground">Složení materiálu:</strong> {material}
            </p>
          )}
          {careInstructions && (
            <p>
              <strong className="text-foreground">Údržba:</strong> {careInstructions}
            </p>
          )}
          <p>
            <strong className="text-foreground">Poznámka:</strong> Oficiální licencovaný produkt FC Zbrojovka Brno
          </p>
        </div>
      )}

      <SizeGuideSheet open={sizeGuideOpen} onOpenChange={setSizeGuideOpen} />
    </div>
  );
};

export default ProductDetails;
