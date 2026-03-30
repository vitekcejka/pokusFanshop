import { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ProductFilters from '@/components/category/ProductFilters';
import SlevySection from '@/components/home/SlevySection';
import ProductGrid from '@/components/category/ProductGrid';
import { mapUrlGenderToFilter, ScarfColor, EditionType } from '@/lib/products';
import { getAvailableEditions } from '@/lib/edition-utils';
import CategoryBanner from '@/components/category/CategoryBanner';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { Skeleton } from '@/components/ui/skeleton';

const DresyPage = () => {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data: products = [], isLoading } = useShopifyProducts({
    tagFilter: 'dresy',
  });

  const [selectedGender, setSelectedGender] = useState(() => mapUrlGenderToFilter(category) || '');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedEdition, setSelectedEdition] = useState<EditionType>('all');
  const [selectedColors, setSelectedColors] = useState<ScarfColor[]>([]);
  const [selectedSubtype, setSelectedSubtype] = useState('');

  const jerseyTypeOptions = [
    { value: 'domaci', label: 'Domácí' },
    { value: 'venkovni', label: 'Venkovní' },
    { value: 'alternativni', label: 'Alternativní' },
  ];

  const maxProductPrice = useMemo(() => Math.max(...products.map(p => p.price), 0), [products]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxProductPrice]);

  useEffect(() => { setPriceRange([0, maxProductPrice]); }, [maxProductPrice]);
  useEffect(() => { const g = mapUrlGenderToFilter(category); if (g) setSelectedGender(g); }, [category]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedGender) params.set('gender', selectedGender);
    if (selectedEdition !== 'all') params.set('edition', selectedEdition);
    if (selectedColors.length > 0) params.set('colors', selectedColors.join(','));
    if (priceRange[0] > 0) params.set('price_min', String(priceRange[0]));
    if (priceRange[1] < maxProductPrice) params.set('price_max', String(priceRange[1]));
    if (sortBy !== 'newest') params.set('sort', sortBy);
    setSearchParams(params, { replace: true });
  }, [selectedGender, selectedEdition, selectedColors, priceRange, sortBy, maxProductPrice, setSearchParams]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (selectedGender) filtered = filtered.filter(p => p.gender === selectedGender || p.gender === 'vsichni');
    if (selectedSubtype) filtered = filtered.filter(p => p.productSubtype === selectedSubtype);
    if (selectedColors.length > 0) filtered = filtered.filter(p => p.scarfColor && selectedColors.includes(p.scarfColor));
    if (selectedEdition === 'limitovane') filtered = filtered.filter(p => p.exclusive === true);
    else if (selectedEdition === 'retro') filtered = filtered.filter(p => p.retro === true);
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'popular': filtered.sort((a, b) => b.popularity - a.popularity); break;
      case 'price_asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price_desc': filtered.sort((a, b) => b.price - a.price); break;
      default: filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
    }
    return filtered;
  }, [products, selectedGender, selectedSubtype, selectedColors, selectedEdition, priceRange, sortBy]);

  const handleResetFilters = () => {
    setSelectedGender(''); setSelectedColors([]); setSelectedEdition('all');
    setPriceRange([0, maxProductPrice]); setSortBy('newest'); setSelectedSubtype('');
  };

  return (
    <Layout bottomSection={<SlevySection />}>
      <CategoryBanner title="Dresy" description="Oficiální dresy FC Zbrojovka Brno pro sezónu 2025/26." />
      <ProductFilters
        selectedGender={selectedGender} onGenderChange={setSelectedGender}
        priceRange={priceRange} onPriceRangeChange={setPriceRange} maxPrice={maxProductPrice}
        sortBy={sortBy} onSortChange={setSortBy}
        selectedColors={selectedColors} onColorsChange={setSelectedColors} showColorFilter={false}
        selectedEdition={selectedEdition} onEditionChange={setSelectedEdition}
        availableEditions={getAvailableEditions(products)}
        productCount={filteredProducts.length} allProducts={products}
        subtypeOptions={jerseyTypeOptions} subtypeLabel="Typ dresu"
        selectedSubtype={selectedSubtype} onSubtypeChange={setSelectedSubtype}
      />
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-8 bg-primary-foreground">
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <ProductGrid products={filteredProducts} baseUrl="/dresy" onResetFilters={handleResetFilters} />
        )}
      </div>
    </Layout>
  );
};

export default DresyPage;
