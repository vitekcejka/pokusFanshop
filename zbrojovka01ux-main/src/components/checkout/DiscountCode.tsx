import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DiscountCodeProps {
  onApplyDiscount: (isValid: boolean) => void;
  isApplied: boolean;
}

const DiscountCode = ({ onApplyDiscount, isApplied }: DiscountCodeProps) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleApply = () => {
    if (!code.trim()) return;

    if (code.toLowerCase() === 'zbrojovka5') {
      setError('');
      setShowSuccess(true);
      onApplyDiscount(true);
    } else {
      setError('Neplatný kód');
      setShowSuccess(false);
      onApplyDiscount(false);
    }
  };

  const handleRemove = () => {
    setCode('');
    setShowSuccess(false);
    setError('');
    onApplyDiscount(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          placeholder="Slevový kód"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError('');
          }}
          disabled={isApplied}
          className={cn(
            "flex-1",
            error && "border-destructive",
            isApplied && "bg-muted"
          )}
        />
        {isApplied ? (
          <Button
            variant="outline"
            onClick={handleRemove}
            className="border-destructive text-destructive hover:bg-destructive hover:text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleApply}
            disabled={!code.trim()}
            className={cn(
              !code.trim() && "bg-muted text-muted-foreground"
            )}
          >
            Použít
          </Button>
        )}
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {showSuccess && isApplied && (
        <p className="text-sm text-secondary flex items-center gap-1">
          <Check className="w-4 h-4" />
          Kód aplikován (-5%)
        </p>
      )}
    </div>
  );
};

export default DiscountCode;
