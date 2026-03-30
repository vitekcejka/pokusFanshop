import { Minus, Plus } from 'lucide-react';

interface QuantityControlProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
}

const QuantityControl = ({ quantity, onQuantityChange }: QuantityControlProps) => {
  const handleDecrease = () => {
    onQuantityChange(quantity - 1);
  };

  const handleIncrease = () => {
    if (quantity < 99) {
      onQuantityChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleDecrease}
        className="w-8 h-8 rounded border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
        aria-label="Snížit množství"
      >
        <Minus className="w-4 h-4" />
      </button>
      
      <span className="w-8 text-center font-medium text-foreground">
        {quantity}
      </span>
      
      <button
        onClick={handleIncrease}
        disabled={quantity >= 99}
        className="w-8 h-8 rounded border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Zvýšit množství"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};

export default QuantityControl;
