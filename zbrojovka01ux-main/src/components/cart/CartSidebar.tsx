import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import CartItem from './CartItem';
import UpsellCarousel from './UpsellCarousel';
import FreeShippingProgressBar from './FreeShippingProgressBar';
import { useNavigate } from 'react-router-dom';

const CartSidebar = () => {
  const { 
    cartItems, 
    isCartOpen, 
    closeCart, 
    cartTotal, 
    cartItemCount,
    freeShippingRemaining,
    hasFreeShipping 
  } = useCart();
  const navigate = useNavigate();

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeCart]);

  const handleCheckout = () => {
    closeCart();
    navigate('/pokladna');
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop with blur effect */}
      <div 
        className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm transition-opacity duration-500"
        onClick={closeCart}
        aria-hidden="true"
      />
      
      {/* Sidebar */}
      <div 
        className="fixed right-0 top-0 bottom-0 w-1/2 max-w-2xl bg-background z-[1000] shadow-2xl flex flex-col animate-slide-in-right"
        style={{ animationDuration: '500ms' }}
        role="dialog"
        aria-label="Nákupní košík"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 bg-background border-b border-border px-6 py-6 z-10 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">
            Váš košík ({cartItemCount})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:text-primary transition-colors"
            aria-label="Zavřít košík"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            /* Empty Cart State */
            <div className="flex flex-col items-center justify-center h-full px-6 py-12">
              <p className="text-lg text-muted-foreground mb-6">Váš košík je prázdný</p>
              <button
                onClick={closeCart}
                className="px-8 py-4 bg-primary text-primary-foreground font-extrabold uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out"
              >
                Pokračovat v nákupu
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="px-6 py-4 space-y-4">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              {/* Upsell Section */}
              <UpsellCarousel />
            </>
          )}
        </div>

        {/* Sticky Footer - Only show when cart has items */}
        {cartItems.length > 0 && (
          <div className="sticky bottom-0 bg-muted border-t border-border px-6 py-6 z-10">
            {/* Free Shipping Progress */}
            <FreeShippingProgressBar 
              currentTotal={cartTotal}
              threshold={2000}
              remaining={freeShippingRemaining}
              hasFreeShipping={hasFreeShipping}
            />

            {/* Total */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-medium text-foreground">Celkem k úhradě:</span>
              <span className="text-2xl font-bold text-primary">
                {cartTotal.toLocaleString('cs-CZ')} Kč
              </span>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-primary text-primary-foreground font-extrabold text-lg uppercase rounded-2xl tracking-[0.06em] hover:bg-primary/90 transition-all duration-200 ease-out"
            >
              Přejít k pokladně
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
