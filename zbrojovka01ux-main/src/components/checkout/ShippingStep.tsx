import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Truck, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { ContactDetails } from './ContactDetailsStep';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface ShippingStepProps {
  contactDetails: ContactDetails;
  shippingMethod: 'gls' | 'zasilkovna';
  onShippingChange: (method: 'gls' | 'zasilkovna') => void;
  onNext: () => void;
  onEditContact: () => void;
  hasFreeShipping?: boolean;
}

const ShippingStep = ({
  contactDetails,
  shippingMethod,
  onShippingChange,
  onNext,
  onEditContact,
  hasFreeShipping = false
}: ShippingStepProps) => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const shippingOptions = [
    {
      id: 'gls' as const,
      name: 'GLS',
      basePrice: 119,
      icon: Truck,
      description: 'Doručení do 2-3 pracovních dnů'
    },
    {
      id: 'zasilkovna' as const,
      name: 'Zásilkovna',
      basePrice: 99,
      icon: MapPin,
      description: 'Vyzvednutí na pobočce'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Contact Details Summary */}
      <Collapsible open={isContactOpen} onOpenChange={setIsContactOpen}>
        <div className="border border-border rounded-2xl p-4">
          <CollapsibleTrigger className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Kontaktní údaje</span>
              {isContactOpen ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEditContact();
              }}
              className="text-sm text-primary hover:underline"
            >
              Upravit
            </button>
          </CollapsibleTrigger>

          <CollapsibleContent className="pt-3">
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{contactDetails.firstName} {contactDetails.lastName}</p>
              <p>{contactDetails.street} {contactDetails.houseNumber}</p>
              <p>{contactDetails.city}, {contactDetails.postalCode}</p>
              <p>{contactDetails.email}</p>
              <p>{contactDetails.phone}</p>
            </div>
          </CollapsibleContent>

          {!isContactOpen && (
            <p className="text-sm text-muted-foreground mt-2">
              {contactDetails.firstName} {contactDetails.lastName}, {contactDetails.city}
            </p>
          )}
        </div>
      </Collapsible>

      {/* Shipping Method Selection */}
      <div>
        <h2 className="text-xl font-bold mb-4">Způsob doručení</h2>

        <div className="space-y-3">
          {shippingOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = shippingMethod === option.id;
            const displayPrice = hasFreeShipping ? 'Zdarma' : `${option.basePrice} Kč`;

            return (
              <button
                key={option.id}
                onClick={() => onShippingChange(option.id)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left",
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center",
                  isSelected ? "bg-primary text-white" : "bg-muted"
                )}>
                  <Icon className="w-6 h-6" />
                </div>

                <div className="flex-1">
                  <p className="font-semibold">{option.name}</p>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </div>

                <div className="text-right">
                  <p className={cn("font-bold", hasFreeShipping && "text-secondary")}>{displayPrice}</p>
                </div>

                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                  isSelected ? "border-primary" : "border-muted-foreground"
                )}>
                  {isSelected && (
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Button
        onClick={onNext}
        className="w-full h-14 text-lg font-bold"
        size="lg"
      >
        PŘEJÍT K PLATBĚ
      </Button>
    </div>
  );
};

export default ShippingStep;
