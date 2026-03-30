import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import type { Product } from '@/lib/products';

import novinkyPromoImg from '@/assets/novinky-promo.png';
import NovinkyProductCard from './NovinkyProductCard';

export interface NovinkyProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  sizes?: string[];
  availableSizes?: string[];
  slug?: string;
  scarfColor?: 'cervena' | 'bila' | 'modra' | 'cerna';
  exclusive?: boolean;
  retro?: boolean;
  isScarf?: boolean;
  isJersey?: boolean;
  jerseyType?: string;
  jerseyGender?: string;
  image?: string;
}

function shopifyToNovinky(p: Product): NovinkyProduct {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    originalPrice: p.originalPrice,
    discount: p.discount,
    sizes: p.sizes || p.allSizes,
    availableSizes: p.availableSizes || p.allAvailableSizes,
    slug: p.slug,
    scarfColor: p.scarfColor,
    exclusive: p.exclusive,
    retro: p.retro,
    isScarf: p.productType === 'sala',
    isJersey: p.productType === 'dres',
    image: p.image,
  };
}

const NovinkySection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: products = [] } = useShopifyProducts({ tagFilter: 'novinka' });

  const novinkyProducts = products.map(shopifyToNovinky);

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
    <section className="relative py-[60px] overflow-hidden">
      <div
        className="absolute inset-0 z-[0] scale-110 bg-gradient-to-br from-background via-muted/80 to-background"
        style={{ filter: 'blur(60px)' }}
      />

      <div className="relative z-[1] mx-auto px-6 lg:px-12 2xl:px-20">

        {/* === PART 1: FEATURED BANNER === */}
        <div className="relative w-full aspect-[5/2] rounded-[32px] overflow-hidden">
          <div
            className="absolute z-[1] left-4 top-4 bottom-4 md:left-6 md:top-6 md:bottom-6 lg:left-8 lg:top-8 lg:bottom-8 rounded-[24px] overflow-hidden"
            style={{ width: 'calc(65% - 16px)' }}
          >
            <img src={novinkyPromoImg} alt="Novinky FC Zbrojovka Brno" className="w-full h-full object-cover" />
          </div>

          <div
            className="absolute z-[2] right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 w-[55%] md:w-[44%] lg:w-[40%] rounded-[24px] px-6 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12 flex flex-col justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(245,245,248,0.88) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.15), 0 8px 20px -8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <h2 className="font-extrabold text-[28px] md:text-[38px] lg:text-[48px] text-foreground tracking-[-0.5px] mb-3 md:mb-4 leading-[1.1]">
              Novinky
            </h2>
            <p className="text-muted-foreground text-xs md:text-sm lg:text-base leading-relaxed mb-6 md:mb-8 hidden md:block">
              Objevte nejnovější produkty z&nbsp;oficiálního fanshopu FC&nbsp;Zbrojovka Brno.
            </p>
            <Link
              to="/novinky"
              className="self-start inline-block bg-primary text-primary-foreground font-extrabold text-sm md:text-base px-8 md:px-10 py-3 md:py-4 rounded-2xl uppercase tracking-[0.06em] hover:bg-primary/90 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out"
            >
              Zobrazit vše
            </Link>
          </div>
        </div>

        {/* === PART 2: PRODUCT CAROUSEL === */}
        {novinkyProducts.length > 0 && (
          <div className="relative mt-12">
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out"
              aria-label="Předchozí"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out"
              aria-label="Další"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {novinkyProducts.map((product) => (
                <NovinkyProductCard key={product.id} product={product} />
              ))}

              <div className="flex-shrink-0 snap-start rounded-2xl bg-card border border-border p-5 flex flex-col" style={{ width: 'var(--carousel-card-width)' }}>
                <div className="flex-1 rounded-lg bg-muted flex items-center justify-center">
                  <Link
                    to="/novinky"
                    className="px-8 py-3 bg-primary text-primary-foreground font-extrabold text-sm uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out"
                  >
                    Zobrazit více
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default NovinkySection;
