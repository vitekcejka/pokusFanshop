import { useCart } from '@/contexts/CartContext';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import DiscountCode from './DiscountCode';

interface OrderSummaryProps {
  shippingMethod: 'gls' | 'zasilkovna' | null;
  paymentMethod: 'card' | 'transfer' | 'googlepay' | 'cod' | null;
  isDiscountApplied: boolean;
  onApplyDiscount: (isValid: boolean) => void;
  currentStep: number;
}

const OrderSummary = ({
  shippingMethod,
  paymentMethod,
  isDiscountApplied,
  onApplyDiscount,
  currentStep
}: OrderSummaryProps) => {
  const { cartItems, cartTotal } = useCart();

  // Calculate prices
  const subtotal = cartTotal;
  const discount = isDiscountApplied ? Math.round(subtotal * 0.05) : 0;
  const subtotalAfterDiscount = subtotal - discount;
  
  // Free shipping when subtotal after discount >= 2000 Kč
  const hasFreeShipping = subtotalAfterDiscount >= 2000;
  const baseShippingCost = shippingMethod === 'gls' ? 119 : shippingMethod === 'zasilkovna' ? 99 : 0;
  const shippingCost = hasFreeShipping ? 0 : baseShippingCost;
  
  const codFee = paymentMethod === 'cod' ? 30 : 0;
  const total = subtotalAfterDiscount + (currentStep >= 3 ? shippingCost : 0) + (currentStep >= 4 ? codFee : 0);

  const formatPrice = (price: number) => {
    return price.toLocaleString('cs-CZ') + ' Kč';
  };

  const getCustomizationText = (item: typeof cartItems[0]) => {
    if (item.customization.type === 'player' && item.customization.playerNumber) {
      return `Hráč: ${item.customization.playerNumber} - ${item.customization.playerSurname}`;
    }
    if (item.customization.type === 'custom' && item.customization.customName) {
      return `Vlastní: ${item.customization.customName} ${item.customization.customNumber}`;
    }
    return null;
  };

  return (
    <div className="bg-muted/30 rounded-2xl p-6 sticky top-6">
      <h2 className="text-lg font-bold mb-4">Souhrn objednávky</h2>

      {/* Products List */}
      <ScrollArea className="h-[200px] pr-4">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-3 pb-4 border-b border-border last:border-0">
              {/* Thumbnail */}
              <div className="w-16 h-16 bg-muted rounded flex-shrink-0 flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-muted-foreground">IMG</span>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">Velikost: {item.size}</p>
                {getCustomizationText(item) && (
                  <p className="text-xs text-muted-foreground">{getCustomizationText(item)}</p>
                )}
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-muted-foreground">x{item.quantity}</span>
                  <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <Separator className="my-4" />

      {/* Discount Code */}
      <div className="mb-4">
        <DiscountCode 
          onApplyDiscount={onApplyDiscount} 
          isApplied={isDiscountApplied} 
        />
      </div>

      <Separator className="my-4" />

      {/* Price Summary */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Mezisoučet:</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {isDiscountApplied && (
          <div className="flex justify-between text-sm">
            <span className="text-secondary">Sleva (zbrojovka5):</span>
            <span className="text-secondary">-{formatPrice(discount)}</span>
          </div>
        )}

        {currentStep >= 3 && shippingMethod && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Doprava:</span>
            <span className={hasFreeShipping ? "text-secondary font-medium" : ""}>
              {hasFreeShipping ? "Zdarma" : formatPrice(shippingCost)}
            </span>
          </div>
        )}

        {currentStep >= 4 && paymentMethod === 'cod' && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Platba na dobírku:</span>
            <span>+{formatPrice(codFee)}</span>
          </div>
        )}

        <Separator className="my-2" />

        <div className="flex justify-between items-center pt-2">
          <span className="font-bold">Celkem k úhradě:</span>
          <span className="text-xl font-bold text-primary">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
