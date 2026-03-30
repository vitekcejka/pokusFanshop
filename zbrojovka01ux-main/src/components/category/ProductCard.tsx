import { Link } from 'react-router-dom';
import { Product, getColorGradient } from '@/lib/products';

interface ProductCardProps {
  product: Product;
  baseUrl: string;
}

const ProductCard = ({ product, baseUrl }: ProductCardProps) => {
  // For product listing, link to product detail. BaseUrl should be like "/saly"
  const productUrl = `${baseUrl}/produkt/${product.slug}`;
  const displaySizes = product.availableSizes || product.sizes;
  const hasMultipleSizes = displaySizes && displaySizes.length > 1;
  const isExclusive = product.exclusive === true;
  
  // Get background style based on scarf color or fallback
  const getBackgroundStyle = () => {
    if (product.scarfColor) {
      return { background: getColorGradient(product.scarfColor) };
    }
    return {};
  };
  
  return (
    <Link
      to={productUrl}
      className="group block rounded-2xl p-4 bg-background relative overflow-hidden border border-border"
    >
      {/* Exclusive diagonal stripe badge */}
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
      
      {/* Retro diagonal stripe badge */}
      {product.retro && (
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
            className={`w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${!product.scarfColor ? (product.color || 'bg-muted') : ''}`}
            style={getBackgroundStyle()}
          >
            <span className={`text-sm font-medium text-center px-4 ${
              product.scarfColor === 'bila' ? 'text-foreground/60' : 'text-white/80'
            }`}>
              {product.name}
            </span>
          </div>
        )}
        
        {/* Sale Badge - bottom left corner of image */}
        {product.discount && (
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

      {/* Stock quantity */}
      {product.stockQuantity !== undefined && (
        <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-zbrojovka-blue flex-shrink-0" />
          <span>Skladem {product.stockQuantity} ks</span>
        </div>
      )}
      
      {/* Sizes on hover */}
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
    </Link>
  );
};

export default ProductCard;
