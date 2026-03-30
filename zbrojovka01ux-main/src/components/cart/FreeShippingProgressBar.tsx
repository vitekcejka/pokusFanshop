import { Check } from 'lucide-react';

interface FreeShippingProgressBarProps {
  currentTotal: number;
  threshold: number;
  remaining: number;
  hasFreeShipping: boolean;
}

const FreeShippingProgressBar = ({ 
  currentTotal, 
  threshold, 
  remaining, 
  hasFreeShipping 
}: FreeShippingProgressBarProps) => {
  const progressPercentage = Math.min(100, (currentTotal / threshold) * 100);

  return (
    <div className="mb-4">
      {/* Progress Bar */}
      <div className="h-2.5 bg-border rounded-full overflow-hidden mb-2">
        <div 
          className={`h-full transition-all duration-300 rounded-full ${
            hasFreeShipping ? 'bg-secondary' : 'bg-primary'
          }`}
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Message */}
      <p className="text-sm text-center">
        {hasFreeShipping ? (
          <span className="flex items-center justify-center gap-1 text-secondary font-medium">
            <Check className="w-4 h-4" />
            Máte dopravu zdarma!
          </span>
        ) : (
          <span className="text-muted-foreground">
            Nakupte ještě za <strong className="text-foreground">{remaining.toLocaleString('cs-CZ')} Kč</strong> a získejte dopravu zdarma
          </span>
        )}
      </p>
    </div>
  );
};

export default FreeShippingProgressBar;
