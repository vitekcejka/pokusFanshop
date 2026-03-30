import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import type { Product } from '@/lib/products';
import doporucujemeBg from '@/assets/doporucujeme-bg.svg';
import { Skeleton } from '@/components/ui/skeleton';

const DoporucujemeProductCard = ({ product }: { product: Product }) => {
  const hasMultipleSizes = product.sizes && product.sizes.length > 1;
  const isExclusive = product.exclusive === true;
  const linkTo = `/doporucujeme/produkt/${product.slug}`;

  return (
    <Link to={linkTo} className="block">
      <div className="flex-shrink-0 snap-start group rounded-2xl p-5 bg-card border border-border relative overflow-hidden transition-all duration-300" style={{ width: 'var(--carousel-card-width)' }}>
        {isExclusive && (
          <div
            className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
            style={{ background: 'linear-gradient(135deg, #155196 0%, #1e6bb8 100%)', boxShadow: '0 2px 8px rgba(21, 81, 150, 0.4)', width: '200px' }}
          >
            LIMITOVANÁ EDICE
          </div>
        )}

        {product.retro && !isExclusive && (
          <div
            className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
            style={{ background: 'linear-gradient(135deg, #000000 0%, #333333 100%)', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)', width: '200px' }}
          >
            RETRO
          </div>
        )}

        <div className="aspect-[3/4] rounded-lg mb-4 overflow-hidden relative">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted transition-transform duration-300 group-hover:scale-110">
              <span className="text-sm font-medium text-center px-4 text-muted-foreground">{product.name}</span>
            </div>
          )}

          {product.discount && (
            <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold z-10">
              -{product.discount}%
            </div>
          )}
        </div>

        <h3 className="text-base font-medium text-foreground mb-2 truncate">{product.name}</h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">{product.price.toLocaleString('cs-CZ')} Kč</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{product.originalPrice.toLocaleString('cs-CZ')} Kč</span>
          )}
        </div>

        <div className="mt-2 h-[20px] flex items-start gap-1 overflow-hidden">
          {hasMultipleSizes &&
            product.sizes!.map((size) => (
              <span key={size} className="px-1.5 py-0 text-[10px] leading-4 font-medium bg-muted text-muted-foreground rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {size}
              </span>
            ))}
        </div>
      </div>
    </Link>
  );
};

const SlevySection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: products = [], isLoading } = useShopifyProducts({ tagFilter: 'doporucujeme' });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 304;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 relative bg-primary overflow-hidden">
      <img src={doporucujemeBg} alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" aria-hidden="true" />
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 relative z-10">
        <div
          className="mx-auto mb-12 w-fit rounded-[24px] px-12 py-10"
          style={{ background: 'rgba(255,255,255,1)', boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.15), 0 8px 20px -8px rgba(0, 0, 0, 0.08)' }}
        >
          <h2 className="font-extrabold text-center text-foreground text-4xl tracking-[-0.5px]">DOPORUČUJEME</h2>
        </div>

        <div className="relative">
          <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors" aria-label="Předchozí">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors" aria-label="Další">
            <ChevronRight className="w-5 h-5" />
          </button>

          <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex-shrink-0 snap-start rounded-2xl p-5 bg-card border border-border" style={{ width: 'var(--carousel-card-width)' }}>
                  <Skeleton className="aspect-[3/4] w-full rounded-lg mb-4" />
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : (
              <>
                {products.map((product) => (
                  <DoporucujemeProductCard key={product.id} product={product} />
                ))}
                <div className="flex-shrink-0 snap-start rounded-2xl bg-card border border-border p-5 flex flex-col" style={{ width: 'var(--carousel-card-width)' }}>
                  <div className="flex-1 rounded-lg bg-muted flex items-center justify-center">
                    <Link to="/doporucujeme" className="px-8 py-3 bg-primary text-primary-foreground font-extrabold text-sm uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out">
                      Zobrazit více
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SlevySection;
