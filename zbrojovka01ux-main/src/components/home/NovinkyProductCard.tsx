import { Link } from 'react-router-dom';
import { getColorGradient } from '@/lib/products';
import type { NovinkyProduct } from './NovinkySection';

const NovinkyProductCard = ({ product }: { product: NovinkyProduct }) => {
  const displaySizes = product.availableSizes || product.sizes;
  const hasMultipleSizes = displaySizes && displaySizes.length > 1;
  const isExclusive = product.exclusive === true;
  const isOnSale = product.discount && product.discount > 0;

  const getBackgroundStyle = () => {
    if (product.isScarf && product.scarfColor && !product.image) {
      return { background: getColorGradient(product.scarfColor) };
    }
    return {};
  };

  const cardContent = (
    <div className="flex-shrink-0 snap-start group rounded-2xl p-5 bg-card border border-border relative overflow-hidden transition-all duration-300" style={{ width: 'var(--carousel-card-width)' }}>
      {/* Exclusive badge */}
      {isExclusive && (
        <div
          className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
          style={{
            background: 'linear-gradient(135deg, #155196 0%, #1e6bb8 100%)',
            boxShadow: '0 2px 8px rgba(21, 81, 150, 0.4)',
            width: '200px',
          }}
        >
          LIMITOVANÁ EDICE
        </div>
      )}

      {/* Retro badge */}
      {product.retro && !isExclusive && (
        <div
          className="absolute top-8 -right-14 z-10 py-1.5 text-[11px] font-bold tracking-wider text-white rotate-45 text-center"
          style={{
            background: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            width: '200px',
          }}
        >
          RETRO
        </div>
      )}

      {/* Product Image */}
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

        {isOnSale && (
          <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold z-10">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Name */}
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

      {/* Sizes on hover - fixed height container */}
      <div className="mt-2 h-[20px] flex items-start gap-1 overflow-hidden">
        {hasMultipleSizes &&
          displaySizes!.map((size) => (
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

  // Determine link path
  const getLinkPath = () => {
    if (product.isScarf && product.slug) {
      return `/saly/produkt/${product.slug}`;
    }
    if (product.isJersey && product.jerseyType) {
      const gender = product.jerseyGender || 'muzi';
      return `/dresy/${product.jerseyType}/${gender}`;
    }
    if (product.slug) {
      return `/produkt/${product.slug}`;
    }
    return null;
  };

  const linkPath = getLinkPath();

  if (linkPath) {
    return (
      <Link to={linkPath} className="block">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default NovinkyProductCard;
