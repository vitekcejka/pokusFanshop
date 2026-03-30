import { Trash2 } from 'lucide-react';
import { useCart, CartItem as CartItemType } from '@/contexts/CartContext';
import QuantityControl from './QuantityControl';

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.id, newQuantity);
  };

  const itemSubtotal = item.price * item.quantity;

  return (
    <div className="flex gap-4 pb-4 border-b border-border relative">
      {/* Product Image */}
      <div className="w-20 h-24 bg-muted rounded border border-border flex items-center justify-center flex-shrink-0 overflow-hidden">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-xs text-muted-foreground">Produkt</span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-semibold text-foreground text-base pr-8 truncate">{item.name}</h3>
          <button
            onClick={() => removeFromCart(item.id)}
            className="absolute top-0 right-0 p-1 text-primary hover:text-primary/80 transition-colors"
            aria-label="Odebrat položku"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="text-sm text-muted-foreground space-y-0.5 mb-2">
          <p>Velikost: {item.size}</p>
          
          {/* Jersey customization details */}
          {item.customization.type === 'player' && (
            <p>Hráč: {item.customization.playerNumber} - {item.customization.playerSurname} (+399 Kč)</p>
          )}
          {item.customization.type === 'custom' && (
            <>
              {item.customization.customName && <p>Jméno: {item.customization.customName}</p>}
              {item.customization.customNumber !== undefined && <p>Číslo: {item.customization.customNumber}</p>}
              <p className="text-xs text-muted-foreground">(+499 Kč)</p>
            </>
          )}
          {item.leagueBadge && item.leagueBadge !== 'Žádná' && (
            <p>Liga: {item.leagueBadge} (+149 Kč)</p>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-3">
          {item.price.toLocaleString('cs-CZ')} Kč
        </p>

        {/* Quantity Controls & Subtotal */}
        <div className="flex items-center justify-between">
          <QuantityControl 
            quantity={item.quantity} 
            onQuantityChange={handleQuantityChange} 
          />
          <p className="font-bold text-foreground">
            Celkem: {itemSubtotal.toLocaleString('cs-CZ')} Kč
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
