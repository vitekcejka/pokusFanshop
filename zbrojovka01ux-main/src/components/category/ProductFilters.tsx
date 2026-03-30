import { SlidersHorizontal, ChevronDown, ChevronUp, X, Filter } from 'lucide-react';

import PriceSlider from '@/components/category/PriceSlider';
import { useState, useEffect, useRef, useMemo } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { genderOptions, sortOptions, colorOptions, ScarfColor, EditionType, getResultText, Product } from '@/lib/products';

interface EditionOption {
  value: EditionType;
  label: string;
}

interface ProductFiltersProps {
  selectedGender: string;
  onGenderChange: (gender: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  maxPrice: number;
  sortBy: string;
  onSortChange: (sort: string) => void;
  selectedColors?: ScarfColor[];
  onColorsChange?: (colors: ScarfColor[]) => void;
  showColorFilter?: boolean;
  selectedEdition?: EditionType;
  onEditionChange?: (edition: EditionType) => void;
  availableEditions?: EditionOption[];
  productCount?: number;
  allProducts?: Product[];
  customGenderOptions?: { value: string; label: string }[];
  customGenderLabel?: string;
  // Subtype filter (for Doplňky)
  subtypeOptions?: { value: string; label: string }[];
  subtypeLabel?: string;
  selectedSubtype?: string;
  onSubtypeChange?: (subtype: string) => void;
  // Hide specific filters
  hideGenderFilter?: boolean;
  hideEditionFilter?: boolean;
}

const ProductFilters = ({
  selectedGender,
  onGenderChange,
  priceRange,
  onPriceRangeChange,
  maxPrice,
  sortBy,
  onSortChange,
  selectedColors = [],
  onColorsChange,
  showColorFilter = false,
  selectedEdition = 'all',
  onEditionChange,
  availableEditions,
  productCount,
  allProducts = [],
  customGenderOptions,
  customGenderLabel,
  subtypeOptions,
  subtypeLabel,
  selectedSubtype = '',
  onSubtypeChange,
  hideGenderFilter = false,
  hideEditionFilter = false,
}: ProductFiltersProps) => {
  const activeGenderOptions = customGenderOptions || genderOptions;
  const genderFilterLabel = customGenderLabel || 'Pro koho';
  const showEditionFilter = !hideEditionFilter && availableEditions && availableEditions.length > 0;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Accordion open state — multiple can be open
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['gender']));

  const toggleSection = (section: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  };

  // Compute price checkpoints from actual product prices
  const priceCheckpoints = useMemo(() => {
    if (allProducts.length === 0) return [0, maxPrice];
    const prices = [...new Set(allProducts.map(p => p.price))].sort((a, b) => a - b);
    // Always include 0 and maxPrice
    const checkpoints = [0, ...prices];
    if (!checkpoints.includes(maxPrice)) checkpoints.push(maxPrice);
    return [...new Set(checkpoints)].sort((a, b) => a - b);
  }, [allProducts, maxPrice]);

  // Find nearest checkpoint for a given value
  const findNearestCheckpoint = (value: number): number => {
    let nearest = priceCheckpoints[0];
    let minDist = Math.abs(value - nearest);
    for (const cp of priceCheckpoints) {
      const dist = Math.abs(value - cp);
      if (dist < minDist) {
        minDist = dist;
        nearest = cp;
      }
    }
    return nearest;
  };

  // Lock body scroll
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isSidebarOpen]);

  // Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSidebarOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Close sort dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedSortLabel = sortOptions.find(s => s.value === sortBy)?.label || 'Nejnovější';

  const allEditionOptions = [{ value: 'all' as EditionType, label: 'Všechny' }, ...(availableEditions || [])];

  const handleColorToggle = (colorValue: string) => {
    if (colorValue === '') {
      onColorsChange?.([]);
    } else {
      const color = colorValue as ScarfColor;
      if (selectedColors.includes(color)) {
        onColorsChange?.(selectedColors.filter(c => c !== color));
      } else {
        onColorsChange?.([...selectedColors, color]);
      }
    }
  };

  const handleClearAll = () => {
    onGenderChange('');
    onColorsChange?.([]);
    onEditionChange?.('all');
    onPriceRangeChange([0, maxPrice]);
    onSubtypeChange?.('');
  };

  // Count active filters
  const activeFilterCount = [
    selectedGender !== '',
    selectedColors.length > 0,
    selectedEdition !== 'all',
    priceRange[0] > 0 || priceRange[1] < maxPrice,
    selectedSubtype !== '',
  ].filter(Boolean).length;

  // Collapsible section component
  const FilterSection = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => {
    const isOpen = openSections.has(id);
    return (
      <div className="border-b border-border">
        <button
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between px-6 py-4 bg-muted/50 hover:bg-muted transition-colors"
        >
          <span className="text-sm font-semibold text-foreground">{title}</span>
          {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>
        <div
          className="overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }}
        >
          <div className="px-6 py-4 space-y-3">
            {children}
          </div>
        </div>
      </div>
    );
  };

  // (PriceSlider extracted to separate component)

  const gridStyle = { maxWidth: 'calc(4 * var(--carousel-card-width) + 3 * 24px)', margin: '0 auto' };

  return (
    <>
      {/* Filter bar — sticky while scrolling products */}
      <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-md">
        <div className="py-4" style={gridStyle}>
        <div className="flex items-center justify-between">
          {/* Left: Filtrování button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-background border-2 border-border rounded-lg hover:border-primary/50 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium text-foreground">Filtrování</span>
            {activeFilterCount > 0 && (
              <span className="ml-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Center: Result count */}
          {productCount !== undefined && (
            <span className="text-lg font-bold text-foreground">{getResultText(productCount)}</span>
          )}

          {/* Right: Sort dropdown */}
          <div ref={sortRef} className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className={`flex items-center gap-2 px-4 py-2.5 bg-background border-2 rounded-lg transition-colors ${
                isSortOpen ? 'border-primary' : 'border-border hover:border-primary/50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm font-medium text-foreground">{selectedSortLabel}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>

            {isSortOpen && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-background border border-border rounded-lg shadow-lg z-20">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onSortChange(option.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted ${
                      sortBy === option.value ? 'bg-primary/10 text-primary font-medium' : 'text-foreground'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      {isSidebarOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => setIsSidebarOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar from left */}
          <div
            className="fixed left-0 top-0 bottom-0 w-[400px] max-w-[90vw] bg-background z-[1000] shadow-2xl flex flex-col animate-slide-in-left"
            role="dialog"
            aria-label="Filtry"
          >
            {/* Header */}
            <div className="sticky top-0 bg-background border-b border-border px-6 py-6 z-10 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Filtry</h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 hover:text-primary transition-colors"
                aria-label="Zavřít filtry"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable filter content */}
            <div className="flex-1 overflow-y-auto">
              {/* Gender / Category filter */}
              {!hideGenderFilter && (
                <FilterSection id="gender" title={genderFilterLabel}>
                  {activeGenderOptions.map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={selectedGender === option.value}
                        onCheckedChange={() => onGenderChange(option.value)}
                      />
                      <span className="text-sm text-foreground">{option.label}</span>
                    </label>
                  ))}
                </FilterSection>
              )}

              {/* Subtype filter (e.g. product type within Doplňky section) */}
              {subtypeOptions && subtypeOptions.length > 0 && onSubtypeChange && (
                <FilterSection id="subtype" title={subtypeLabel || 'Typ produktu'}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={selectedSubtype === ''}
                      onCheckedChange={() => onSubtypeChange('')}
                    />
                    <span className="text-sm text-foreground">Všechny</span>
                  </label>
                  {subtypeOptions.map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={selectedSubtype === option.value}
                        onCheckedChange={() => onSubtypeChange(option.value)}
                      />
                      <span className="text-sm text-foreground">{option.label}</span>
                    </label>
                  ))}
                </FilterSection>
              )}

              {/* Color filter — only show colors available in current products */}
              {showColorFilter && (() => {
                const availableColors = [...new Set(allProducts.map(p => p.scarfColor).filter(Boolean))] as ScarfColor[];
                const filteredColorOptions = colorOptions.filter(o => o.value === '' || availableColors.includes(o.value as ScarfColor));
                return filteredColorOptions.length > 1 ? (
                  <FilterSection id="color" title="Barva">
                    {filteredColorOptions.map((option) => {
                      const isChecked = option.value === ''
                        ? selectedColors.length === 0
                        : selectedColors.includes(option.value as ScarfColor);
                      return (
                        <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => handleColorToggle(option.value)}
                          />
                          {option.value && (
                            <span
                              className="w-4 h-4 rounded-full border border-border shrink-0"
                              style={{
                                background: option.value === 'cervena' ? '#DC143C' :
                                  option.value === 'bila' ? '#ffffff' :
                                  option.value === 'modra' ? '#155196' :
                                  option.value === 'cerna' ? '#000000' : 'transparent'
                              }}
                            />
                          )}
                          <span className="text-sm text-foreground">{option.label}</span>
                        </label>
                      );
                    })}
                  </FilterSection>
                ) : null;
              })()}

              {/* Edition filter */}
              {showEditionFilter && (
                <FilterSection id="edition" title="Edice">
                  {allEditionOptions.map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={selectedEdition === option.value}
                        onCheckedChange={() => onEditionChange?.(option.value)}
                      />
                      <span className="text-sm text-foreground">{option.label}</span>
                    </label>
                  ))}
                </FilterSection>
              )}

              {/* Price filter with checkpoints */}
              <FilterSection id="price" title="Cena">
                <PriceSlider
                  priceRange={priceRange}
                  onPriceRangeChange={onPriceRangeChange}
                  maxPrice={maxPrice}
                  priceCheckpoints={priceCheckpoints}
                />
              </FilterSection>
            </div>

            {/* Sticky Footer */}
            <div className="sticky bottom-0 bg-background border-t border-border px-6 py-4 z-10 flex items-center gap-3">
              <button
                onClick={handleClearAll}
                className="flex-1 py-3 border-2 border-border rounded-2xl text-sm font-extrabold uppercase tracking-[0.06em] text-foreground hover:bg-muted transition-colors"
              >
                Vymazat vše
              </button>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-2xl text-sm font-extrabold uppercase tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out"
              >
                Zobrazit {productCount !== undefined ? getResultText(productCount) : 'výsledky'}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ProductFilters;
