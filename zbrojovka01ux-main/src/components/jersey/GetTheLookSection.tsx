import { useState } from 'react';
import GetTheLookPanel from './GetTheLookPanel';

interface OutfitProduct {
  id: number;
  name: string;
  variant: string;
  price: number;
}

const outfitProducts: OutfitProduct[] = [
  { id: 1, name: 'Šála FC Zbrojovka', variant: 'Červeno-bílá / Unisex', price: 499 },
  { id: 2, name: 'Čepice FC Zbrojovka', variant: 'Kulich / Červená', price: 349 },
  { id: 3, name: 'Ponožky FC Zbrojovka', variant: 'Červená / Sada 2 ks', price: 249 },
];

const GetTheLookSection = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const formatProductCount = (count: number) => {
    if (count === 1) return '1 produkt';
    if (count >= 2 && count <= 4) return `${count} produkty`;
    return `${count} produktů`;
  };

  return (
    <>
      <section className="py-12 bg-muted">
        <div className="mx-auto px-6 lg:px-12 2xl:px-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground uppercase tracking-wide mb-2">
              Získej celý outfit
            </h2>
            <p className="text-muted-foreground">{formatProductCount(outfitProducts.length)}</p>
          </div>

          {/* Products Grid - Clickable */}
          <button
            onClick={() => setIsPanelOpen(true)}
            className="w-full flex justify-center gap-6 cursor-pointer hover:opacity-90 transition-opacity"
          >
          {outfitProducts.map((product) => (
              <div 
                key={product.id} 
                className="w-48 text-center group"
              >
                <div className="aspect-square bg-background rounded-lg border border-border overflow-hidden mb-3">
                  <div className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <span className="text-muted-foreground text-sm">Produkt</span>
                  </div>
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1">{product.name}</h3>
                <p className="font-bold text-foreground">{product.price.toLocaleString('cs-CZ')} Kč</p>
              </div>
            ))}
          </button>
        </div>
      </section>

      {/* Side Panel */}
      <GetTheLookPanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        products={outfitProducts}
      />
    </>
  );
};

export default GetTheLookSection;
