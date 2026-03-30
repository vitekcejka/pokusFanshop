import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  productType: string;
  name: string;
  price: number;
  size?: string;
  jerseyType?: string;
  gender?: string;
  customization?: {
    type: 'none' | 'player' | 'custom';
    playerNumber?: number;
    playerSurname?: string;
    customName?: string;
    customNumber?: number;
  };
  leagueBadge?: string;
  quantity: number;
  image?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  isCartOpen: boolean;
  addToCart: (item: Omit<CartItem, 'id' | 'quantity'>) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  freeShippingRemaining: number;
  hasFreeShipping: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const generateItemId = (item: Omit<CartItem, 'id' | 'quantity'>): string => {
  const customizationKey = item.customization?.type === 'player' 
    ? `player-${item.customization.playerNumber}-${item.customization.playerSurname}`
    : item.customization?.type === 'custom'
    ? `custom-${item.customization.customName}-${item.customization.customNumber}`
    : 'none';
  
  return `${item.productType}-${item.name}-${item.size || 'onesize'}-${item.jerseyType || ''}-${item.gender || ''}-${customizationKey}-${item.leagueBadge || ''}`;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingRemaining = Math.max(0, 2000 - cartTotal);
  const hasFreeShipping = cartTotal >= 2000;

  const addToCart = (item: Omit<CartItem, 'id' | 'quantity'>) => {
    const itemId = generateItemId(item);
    
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(i => i.id === itemId);
      
      if (existingItemIndex >= 0) {
        // Increase quantity of existing item
        const updated = [...prev];
        updated[existingItemIndex] = {
          ...updated[existingItemIndex],
          quantity: updated[existingItemIndex].quantity + 1
        };
        return updated;
      }
      
      // Add as new item
      return [...prev, { ...item, id: itemId, quantity: 1 }];
    });
    
    setIsCartOpen(true);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    if (newQuantity > 99) return;
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      openCart,
      closeCart,
      clearCart,
      cartTotal,
      cartItemCount,
      freeShippingRemaining,
      hasFreeShipping
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
