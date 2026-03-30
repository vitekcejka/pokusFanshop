import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import AvailabilityIndicator from '@/components/ui/AvailabilityIndicator';
import { ChevronDown } from 'lucide-react';

interface ScarfDetailsProps {
  name: string;
  price: number;
  image?: string;
}

const ScarfDetails = ({ name, price, image }: ScarfDetailsProps) => {
  const { addToCart } = useCart();
  const [descOpen, setDescOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      productType: 'scarf',
      name: name,
      price: price,
      size: 'Univerzální velikost',
      customization: { type: 'none' },
      image: image,
    });
  };

  return (
    <div className="py-4">
      {/* Product Name */}
      <h1 className="text-3xl font-bold text-foreground mb-4">
        {name}
      </h1>

      {/* Price */}
      <div className="text-2xl font-bold text-primary mb-8">
        {price.toLocaleString('cs-CZ')} Kč
      </div>

      {/* Size Info */}
      <div className="mb-8">
        <label className="text-sm font-medium text-muted-foreground block mb-2">
          Velikost:
        </label>
        <div className="bg-muted px-4 py-3 rounded-lg">
          <span className="text-foreground">Univerzální velikost</span>
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        className="w-full py-6 text-lg font-bold uppercase bg-cta hover:bg-cta-hover text-cta-foreground"
      >
        Přidat do košíku
      </Button>
      <AvailabilityIndicator />

      {/* Popis produktu dropdown */}
      <button
        onClick={() => setDescOpen(!descOpen)}
        className="w-full mt-4 flex items-center justify-between py-4 px-0 border-t border-border text-left"
      >
        <span className="text-sm font-bold text-foreground uppercase tracking-wide">Popis produktu</span>
        <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${descOpen ? 'rotate-180' : ''}`} />
      </button>
      {descOpen && (
        <div className="pb-4 text-sm text-muted-foreground leading-relaxed border-b border-border">
          <p className="mb-4">
            Oficiální šála FC Zbrojovka Brno vyrobená z kvalitních materiálů v klubových barvách.
            Šála je zdobena klubovým logem a nápisem FC ZBROJOVKA BRNO. Ideální doplněk pro
            každého fanouška, který chce podpořit svůj tým na stadionu i mimo něj.
          </p>
          <p className="mb-4">
            Vyrobeno z měkkého akrylu, který zajišťuje pohodlí a teplo i v chladných dnech.
            Šála má klasický střih a univerzální velikost, která padne každému.
          </p>
          <p>
            <strong className="text-foreground">Složení materiálu:</strong> 100% akryl<br />
            <strong className="text-foreground">Rozměry:</strong> 140 cm × 18 cm<br />
            <strong className="text-foreground">Údržba:</strong> Prát v pračce na 30°C, nesušit v sušičce<br />
            <strong className="text-foreground">Poznámka:</strong> Oficiální licencovaný produkt FC Zbrojovka Brno
          </p>
        </div>
      )}
    </div>
  );
};

export default ScarfDetails;
