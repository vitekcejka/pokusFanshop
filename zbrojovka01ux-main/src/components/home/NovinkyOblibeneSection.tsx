import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductSize, salyProducts, getColorGradient } from '@/lib/products';

// Import product images for Novinky section
import domaciDresImg from '@/assets/novinky/domaci-dres.png';
import venkovniDresImg from '@/assets/novinky/venkovni-dres.png';
import salaDerbyBrnoImg from '@/assets/novinky/sala-derby-brno.png';
import cepiceLogoImg from '@/assets/novinky/cepice-logo.png';
import mikinaFanImg from '@/assets/novinky/mikina-fan.png';
import trickoClassicImg from '@/assets/novinky/tricko-classic.png';
import golmanskyDresImg from '@/assets/novinky/golmansky-dres.png';
import detskyDresImg from '@/assets/novinky/detsky-dres.png';


interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  sizes?: ProductSize[];
  slug?: string;
  scarfColor?: 'cervena' | 'bila' | 'modra' | 'cerna';
  exclusive?: boolean;
  retro?: boolean;
  isScarf?: boolean;
  image?: string;
}

// Get Derby Brno Edition for novinky (exclusive with sale)
const derbyEdition = salyProducts.find(p => p.id === 2);
const novinkyProducts: Product[] = [
  {
    id: 101,
    name: 'Domácí dres 2024/25',
    price: 1799,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: domaciDresImg
  },
  {
    id: 102,
    name: 'Venkovní dres 2024/25',
    price: 1799,
    sizes: ['S', 'M', 'L', 'XL'],
    image: venkovniDresImg
  },
  // Derby Brno Edition - exclusive with sale
  {
    id: derbyEdition?.id || 2,
    name: derbyEdition?.name || 'Šála Derby Brno Edition 2025',
    price: derbyEdition?.price || 589,
    originalPrice: derbyEdition?.originalPrice,
    discount: derbyEdition?.discount,
    slug: derbyEdition?.slug,
    scarfColor: derbyEdition?.scarfColor,
    exclusive: derbyEdition?.exclusive,
    retro: derbyEdition?.retro,
    isScarf: true,
    image: salaDerbyBrnoImg
  },
  {
    id: 104,
    name: 'Čepice Logo',
    price: 349,
    image: cepiceLogoImg
  },
  {
    id: 105,
    name: 'Mikina Fan',
    price: 1299,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: mikinaFanImg
  },
  {
    id: 106,
    name: 'Tričko Classic',
    price: 599,
    sizes: ['S', 'M', 'L'],
    image: trickoClassicImg
  },
  {
    id: 107,
    name: 'Alternativní dres',
    price: 1899,
    sizes: ['M', 'L', 'XL'],
    image: golmanskyDresImg
  },
  {
    id: 108,
    name: 'Dětský dres',
    price: 1499,
    sizes: ['XS', 'S', 'M'],
    image: detskyDresImg
  }
];

// Get Legend Edition and 100. Výročí Edition for oblibene (most popular)
const legendEdition = salyProducts.find(p => p.id === 24);
const vyrociEdition = salyProducts.find(p => p.id === 8);
const oblibeneProducts: Product[] = [
  // Legend Edition - most popular
  {
    id: legendEdition?.id || 24,
    name: legendEdition?.name || 'Šála Legend Edition',
    price: legendEdition?.price || 849,
    originalPrice: legendEdition?.originalPrice,
    discount: legendEdition?.discount,
    slug: legendEdition?.slug,
    scarfColor: legendEdition?.scarfColor,
    exclusive: legendEdition?.exclusive,
    retro: legendEdition?.retro,
    isScarf: true
  },
  {
    id: 202,
    name: 'Hrnek Logo',
    price: 249
  },
  {
    id: 203,
    name: 'Klíčenka Kov',
    price: 149
  },
  {
    id: 204,
    name: 'Čepice Zimní',
    price: 449,
    sizes: ['S', 'M']
  },
  // 100. Výročí Edition
  {
    id: vyrociEdition?.id || 8,
    name: vyrociEdition?.name || 'Šála 100. Výročí Edition',
    price: vyrociEdition?.price || 789,
    originalPrice: vyrociEdition?.originalPrice,
    discount: vyrociEdition?.discount,
    slug: vyrociEdition?.slug,
    scarfColor: vyrociEdition?.scarfColor,
    exclusive: vyrociEdition?.exclusive,
    retro: vyrociEdition?.retro,
    isScarf: true
  },
  {
    id: 206,
    name: 'Peněženka',
    price: 399
  },
  {
    id: 207,
    name: 'Batoh Fan',
    price: 899
  },
  {
    id: 208,
    name: 'Míč Replica',
    price: 599
  }
];

const ProductCard = ({ product }: { product: Product }) => {
  const hasMultipleSizes = product.sizes && product.sizes.length > 1;
  const isExclusive = product.exclusive === true;
  const isOnSale = product.discount && product.discount > 0;

  // Get background style based on scarf color or fallback
  const getBackgroundStyle = () => {
    if (product.isScarf && product.scarfColor && !product.image) {
      return {
        background: getColorGradient(product.scarfColor)
      };
    }
    return {};
  };

  const cardContent = (
    <div className="flex-shrink-0 group block rounded-2xl p-4 bg-card relative overflow-hidden border border-border snap-start" style={{ width: 'var(--carousel-card-width)' }}>
      {/* Exclusive diagonal stripe badge */}
      {isExclusive && (
        <div
          className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
          style={{
            background: 'linear-gradient(135deg, #155196 0%, #1e6bb8 100%)',
            boxShadow: '0 2px 8px rgba(21, 81, 150, 0.4)',
            width: '200px'
          }}
        >
          LIMITOVANÁ EDICE
        </div>
      )}

      {/* Retro diagonal stripe badge */}
      {product.retro && !isExclusive && (
        <div
          className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
          style={{
            background: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            width: '200px'
          }}
        >
          RETRO
        </div>
      )}

      {/* Product Image - 3:4 aspect ratio */}
      <div className="aspect-[3/4] rounded-lg mb-4 overflow-hidden relative">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${!product.isScarf ? 'bg-muted' : ''}`}
            style={getBackgroundStyle()}
          >
            <span
              className={`text-sm font-medium text-center px-4 ${
                product.isScarf && product.scarfColor === 'bila'
                  ? 'text-foreground/60'
                  : product.isScarf
                  ? 'text-white/80'
                  : 'text-muted-foreground'
              }`}
            >
              {product.isScarf ? product.name : 'Produkt'}
            </span>
          </div>
        )}

        {/* Sale Badge - bottom left corner of image */}
        {isOnSale && (
          <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold z-10">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Product Name */}
      <h3 className="text-base font-medium text-foreground mb-2 truncate">
        {product.name}
      </h3>

      {/* Price */}
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold text-primary">
          {product.price.toLocaleString('cs-CZ')} Kč
        </span>
        {product.originalPrice && (
          <span className="text-sm text-muted-foreground line-through">
            {product.originalPrice.toLocaleString('cs-CZ')} Kč
          </span>
        )}
      </div>

      {/* Sizes on hover - always reserve space for consistent card height */}
      <div className="mt-2 h-[20px] flex items-start gap-1 overflow-hidden">
        {hasMultipleSizes &&
          product.sizes!.map((size) => (
            <span
              key={size}
              className="px-1.5 py-0 text-[10px] leading-4 font-medium bg-muted text-muted-foreground rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              {size}
            </span>
          ))}
      </div>
    </div>
  );

  // Wrap in Link if it's a scarf with a slug
  if (product.isScarf && product.slug) {
    return (
      <Link to={`/saly/produkt/${product.slug}`} className="block">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

const NovinkyOblibeneSection = () => {
  const [activeTab, setActiveTab] = useState<'novinky' | 'oblibene'>('novinky');
  const scrollRef = useRef<HTMLDivElement>(null);
  const products = activeTab === 'novinky' ? novinkyProducts : oblibeneProducts;

  // Reset carousel scroll position when tab changes
  const handleTabChange = (tab: 'novinky' | 'oblibene') => {
    setActiveTab(tab);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 272; // card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        {/* Toggle Buttons */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => handleTabChange('novinky')}
            className={`px-8 py-3 text-sm font-extrabold uppercase tracking-[0.06em] rounded-2xl border-none transition-all duration-200 ease-out ${
              activeTab === 'novinky'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Novinky
          </button>
          <button
            onClick={() => handleTabChange('oblibene')}
            className={`px-8 py-3 text-sm font-extrabold uppercase tracking-[0.06em] rounded-2xl border-none transition-all duration-200 ease-out ${
              activeTab === 'oblibene'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Oblíbené
          </button>
        </div>

        {/* Scrollable Products Carousel - shows 4.5 cards */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors"
            aria-label="Předchozí"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors"
            aria-label="Další"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Products */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 snap-x snap-mandatory"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* Zobrazit více button */}
            <div className="flex-shrink-0 group block rounded-2xl p-4 bg-card border border-border snap-start" style={{ width: 'var(--carousel-card-width)' }}>
              <div className="aspect-[3/4] rounded-lg mb-4 overflow-hidden bg-muted flex items-center justify-center">
                <Link
                  to={activeTab === 'novinky' ? '/novinky' : '/oblibene'}
                  className="px-8 py-3 bg-primary text-primary-foreground font-extrabold text-sm uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out"
                >
                  Zobrazit více
                </Link>
              </div>
              <div className="h-[52px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NovinkyOblibeneSection;
