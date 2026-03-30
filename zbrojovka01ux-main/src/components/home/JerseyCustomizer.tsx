import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import SizeGuideSheet from '@/components/product/SizeGuideSheet';
import AvailabilityIndicator from '@/components/ui/AvailabilityIndicator';
import { jerseyTypes, genderCategories, sizes, customizations, badges, getFilteredPlayers } from '@/lib/players';
const thumbnails = Array.from({
  length: 7
}, (_, i) => i + 1);
interface JerseyCustomizerProps {
  initialType?: string;
  initialGender?: string;
  showTitle?: boolean;
}
const JerseyCustomizer = ({
  initialType,
  initialGender,
  showTitle = true
}: JerseyCustomizerProps) => {
  const {
    addToCart
  } = useCart();
  const [selectedType, setSelectedType] = useState(initialType || 'domaci');
  const [selectedCategory, setSelectedCategory] = useState(initialGender || 'Muži');
  const [selectedSize, setSelectedSize] = useState('XS');
  const [selectedCustomization, setSelectedCustomization] = useState('Bez potisku');
  const [selectedPlayer, setSelectedPlayer] = useState('');
  const [customName, setCustomName] = useState('');
  const [customNumber, setCustomNumber] = useState('');
  const [selectedBadge, setSelectedBadge] = useState('Žádná');
  const [activeThumb, setActiveThumb] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [descOpen, setDescOpen] = useState(false);

  // Update selections when props change
  useEffect(() => {
    if (initialType) {
      setSelectedType(initialType);
    }
  }, [initialType]);
  useEffect(() => {
    if (initialGender) {
      setSelectedCategory(initialGender);
    }
  }, [initialGender]);

  // Reset size when gender or type changes if current size is unavailable
  useEffect(() => {
    const availableMap: Record<string, Record<string, string[]>> = {
      'domaci': { 'Muži': ['S', 'M', 'L', 'XL', 'XXL'], 'Ženy': ['XS', 'S', 'M', 'L'], 'Děti': ['XS', 'S', 'M'] },
      'venkovni': { 'Muži': ['S', 'M', 'L', 'XL'], 'Ženy': ['XS', 'S', 'M', 'L'], 'Děti': ['XS', 'S', 'M'] },
      'alternativni': { 'Muži': ['M', 'L', 'XL'], 'Ženy': ['XS', 'S', 'M', 'L'], 'Děti': ['XS', 'S', 'M'] },
    };
    const available = availableMap[selectedType]?.[selectedCategory] || sizes;
    if (!available.includes(selectedSize)) {
      setSelectedSize(available[0]);
    }
  }, [selectedCategory, selectedType]);

  // Get filtered players based on jersey type
  const filteredPlayers = getFilteredPlayers(selectedType);

  // Reset player selection when jersey type changes (player might not be in new list)
  useEffect(() => {
    if (selectedPlayer) {
      const playerNumber = parseInt(selectedPlayer.split(' - ')[0]);
      const playerStillAvailable = filteredPlayers.some(p => p.number === playerNumber);
      if (!playerStillAvailable) {
        setSelectedPlayer('');
      }
    }
  }, [selectedType, filteredPlayers, selectedPlayer]);

  // Pricing calculation
  const basePrice = 1799;
  const customizationFee = selectedCustomization === 'Vybrat hráče' ? 399 : selectedCustomization === 'Vlastní úprava' ? 499 : 0;
  const badgeFee = selectedBadge === '2. Liga' ? 149 : 0;
  const price = basePrice + customizationFee + badgeFee;
  return <section className="py-16 bg-primary-foreground">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        {showTitle && <h2 className="font-bold text-center mb-12 text-primary text-4xl">VYTVOŘ SI SVŮJ DRES</h2>}
        
        <div className="grid grid-cols-5 gap-12">
          {/* Left - Product Gallery */}
          <div className="col-span-3 flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-2">
              {thumbnails.map(thumb => <button key={thumb} onClick={() => setActiveThumb(thumb)} className={`w-16 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ease-out ${activeThumb === thumb ? 'border-primary bg-primary/10' : 'border-border bg-background hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'}`}>
                  <span className="text-xs text-muted-foreground">{thumb}</span>
                </button>)}
            </div>

            {/* Main Image */}
            <div className="flex-1 aspect-[3/4] max-h-[600px] bg-background rounded-2xl border border-border flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-64 bg-gradient-to-b from-zbrojovka-red/20 to-zbrojovka-blue/20 rounded-lg mx-auto mb-4 flex items-center justify-center border border-border">
                  <span className="text-muted-foreground text-sm font-medium">
                    {jerseyTypes.find(t => t.id === selectedType)?.name}
                  </span>
                </div>
                <span className="text-muted-foreground text-sm">Foto {activeThumb}</span>
              </div>
            </div>
          </div>

          {/* Right - Configuration */}
          <div className="col-span-2 space-y-8">
            {/* Step 1: Jersey Type */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-3">Vyberte typ dresu:</label>
              <div className="grid grid-cols-3 gap-3">
                {jerseyTypes.map(type => <button key={type.id} onClick={() => setSelectedType(type.id)} className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-200 ease-out ${selectedType === type.id ? 'border-primary bg-primary/10' : 'border-border bg-background hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'}`}>
                    <div className="w-12 h-16 bg-muted rounded mb-2" />
                    <span className="text-xs font-medium text-foreground">{type.name}</span>
                  </button>)}
              </div>
            </div>

            {/* Step 2: Category */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-3">Pro koho:</label>
              <div className="flex gap-2">
                {genderCategories.map(cat => <button key={cat} onClick={() => setSelectedCategory(cat)} className={`flex-1 py-2.5 px-4 rounded-2xl font-medium text-sm transition-all duration-200 ease-out ${selectedCategory === cat ? 'bg-primary text-primary-foreground' : 'bg-background border border-border text-foreground hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'}`}>
                    {cat}
                  </button>)}
              </div>
            </div>

            {/* Step 3: Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-muted-foreground">Velikost:</label>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-sm font-medium text-primary hover:underline cursor-pointer"
                >
                  Tabulka velikostí
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map(size => {
                  // Match available sizes to jersey cards in Novinky
                  const availableMap: Record<string, Record<string, string[]>> = {
                    'domaci': {
                      'Muži': ['S', 'M', 'L', 'XL', 'XXL'],
                      'Ženy': ['XS', 'S', 'M', 'L'],
                      'Děti': ['XS', 'S', 'M'],
                    },
                    'venkovni': {
                      'Muži': ['S', 'M', 'L', 'XL'],
                      'Ženy': ['XS', 'S', 'M', 'L'],
                      'Děti': ['XS', 'S', 'M'],
                    },
                    'alternativni': {
                      'Muži': ['M', 'L', 'XL'],
                      'Ženy': ['XS', 'S', 'M', 'L'],
                      'Děti': ['XS', 'S', 'M'],
                    },
                  };
                  const available = availableMap[selectedType]?.[selectedCategory] || sizes;
                  const sizeAvailable = available.includes(size);
                  return <button
                    key={size}
                    disabled={!sizeAvailable}
                    onClick={() => sizeAvailable && setSelectedSize(size)}
                    className={`py-3 rounded-2xl font-medium text-sm transition-all duration-200 ease-out text-center ${
                      !sizeAvailable
                        ? 'border-2 border-border/40 bg-muted/50 text-muted-foreground/40 cursor-not-allowed line-through'
                        : selectedSize === size
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-background border-2 border-border text-foreground hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'
                    }`}>
                    {size}
                  </button>;
                })}
              </div>
            </div>

            {/* Step 4: Customization */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-3">Potisk:</label>
              <div className="flex gap-2 mb-4">
                {customizations.map(cust => {
                const priceLabel = cust === 'Vybrat hráče' ? ' (+399 Kč)' : cust === 'Vlastní úprava' ? ' (+499 Kč)' : '';
                return <button key={cust} onClick={() => {
                  setSelectedCustomization(cust);
                  setIsDropdownOpen(false);
                }} className={`flex-1 py-2.5 px-6 rounded-2xl font-medium text-sm transition-all duration-200 ease-out ${selectedCustomization === cust ? 'bg-primary text-primary-foreground' : 'bg-background border border-border text-foreground hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'}`}>
                      {cust}{priceLabel}
                    </button>;
              })}
              </div>

              {/* Player Dropdown */}
              {selectedCustomization === 'Vybrat hráče' && <div className="relative">
                  <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full py-3 px-4 bg-background border border-border rounded-2xl flex items-center justify-between text-foreground hover:border-primary/50 transition-colors">
                    <span className={selectedPlayer ? 'text-foreground' : 'text-muted-foreground'}>
                      {selectedPlayer || 'Vyberte hráče'}
                    </span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isDropdownOpen && <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-2xl shadow-lg max-h-60 overflow-y-auto z-20">
                      {filteredPlayers.map(player => <button key={player.number} onClick={() => {
                  setSelectedPlayer(`${player.number} - ${player.surname}`);
                  setIsDropdownOpen(false);
                }} className="w-full px-4 py-2.5 text-left hover:bg-muted transition-colors text-foreground">
                          {player.number} - {player.surname}
                        </button>)}
                    </div>}
                </div>}

              {/* Custom Input */}
              {selectedCustomization === 'Vlastní úprava' && <div className="space-y-3">
                   <input type="text" placeholder="Jméno na dres" value={customName} onChange={e => setCustomName(e.target.value)} className="w-full py-3 px-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                   <input type="number" min="0" max="99" placeholder="Číslo (0-99)" value={customNumber} onChange={e => setCustomNumber(e.target.value)} className="w-full py-3 px-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                </div>}
            </div>

            {/* Step 5: Badge */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-3">Ligový znak:</label>
              <div className="flex gap-2">
                {badges.map(badge => {
                const priceLabel = badge === '2. Liga' ? ' (+149 Kč)' : '';
                return <button key={badge} onClick={() => setSelectedBadge(badge)} className={`flex-1 py-2.5 px-6 rounded-2xl font-medium text-sm transition-all duration-200 ease-out ${selectedBadge === badge ? 'bg-primary text-primary-foreground' : 'bg-background border border-border text-foreground hover:border-primary/50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)]'}`}>
                      {badge}{priceLabel}
                    </button>;
              })}
              </div>
            </div>

            {/* Price & CTA */}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-medium text-foreground">Cena:</span>
                <span className="text-2xl font-bold text-foreground">{price.toLocaleString('cs-CZ')} Kč</span>
              </div>
              <button onClick={() => {
              const jerseyTypeName = jerseyTypes.find(t => t.id === selectedType)?.name || 'Dres';

              // Build customization object
              let customization: {
                type: 'none' | 'player' | 'custom';
                playerNumber?: number;
                playerSurname?: string;
                customName?: string;
                customNumber?: number;
              } = {
                type: 'none'
              };
              if (selectedCustomization === 'Vybrat hráče' && selectedPlayer) {
                const [num, surname] = selectedPlayer.split(' - ');
                customization = {
                  type: 'player',
                  playerNumber: parseInt(num),
                  playerSurname: surname
                };
              } else if (selectedCustomization === 'Vlastní úprava') {
                customization = {
                  type: 'custom',
                  customName: customName || undefined,
                  customNumber: customNumber ? parseInt(customNumber) : undefined
                };
              }
              addToCart({
                productType: 'jersey',
                name: `Dres FC Zbrojovka - ${jerseyTypeName}`,
                price: price,
                size: selectedSize,
                jerseyType: jerseyTypeName,
                gender: selectedCategory,
                customization,
                leagueBadge: selectedBadge
              });
            }} className="w-full py-4 bg-cta text-cta-foreground font-bold text-lg uppercase rounded-2xl hover:bg-cta-hover hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out">
                Přidat do košíku
              </button>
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
                    Představujeme oficiální dres FC Zbrojovka Brno pro sezónu 2024/25. Tento dres je vyroben
                    z vysoce kvalitních materiálů a nese autentické klubové znaky. Ikonické červeno-bílé pruhy
                    symbolizují dlouhou historii klubu a hrdost všech fanoušků Zbrojovky.
                  </p>
                  <p className="mb-4">
                    Dres je vyroben z prodyšného polyesterového materiálu s technologií odvodu vlhkosti,
                    která zajišťuje maximální pohodlí při nošení.
                  </p>
                  <p>
                    <strong className="text-foreground">Složení materiálu:</strong> 100% polyester<br />
                    <strong className="text-foreground">Údržba:</strong> Prát při 30°C, nesušit v sušičce, nežehlit potisk<br />
                    <strong className="text-foreground">Poznámka:</strong> Oficiální licencovaný produkt FC Zbrojovka Brno
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <SizeGuideSheet open={sizeGuideOpen} onOpenChange={setSizeGuideOpen} />
    </section>;
};
export default JerseyCustomizer;