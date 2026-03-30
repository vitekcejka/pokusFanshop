import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CreditCard, Building2, Smartphone, Banknote, ChevronDown, ChevronUp } from 'lucide-react';
import { ContactDetails } from './ContactDetailsStep';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export interface CardDetails {
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardName: string;
}

interface PaymentStepProps {
  contactDetails: ContactDetails;
  shippingMethod: 'gls' | 'zasilkovna';
  paymentMethod: 'card' | 'transfer' | 'googlepay' | 'cod';
  cardDetails: CardDetails;
  onPaymentChange: (method: 'card' | 'transfer' | 'googlepay' | 'cod') => void;
  onCardDetailsChange: (details: CardDetails) => void;
  onEditContact: () => void;
  onEditShipping: () => void;
  onSubmit: () => void;
  hasFreeShipping?: boolean;
}

const PaymentStep = ({
  contactDetails,
  shippingMethod,
  paymentMethod,
  cardDetails,
  onPaymentChange,
  onCardDetailsChange,
  onEditContact,
  onEditShipping,
  onSubmit,
  hasFreeShipping = false
}: PaymentStepProps) => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const paymentOptions = [
    {
      id: 'card' as const,
      name: 'Platba kartou online',
      price: 'zdarma',
      icon: CreditCard
    },
    {
      id: 'transfer' as const,
      name: 'Platba bankovním převodem',
      price: 'zdarma',
      icon: Building2
    },
    {
      id: 'googlepay' as const,
      name: 'Google Pay',
      price: 'zdarma',
      icon: Smartphone
    },
    {
      id: 'cod' as const,
      name: 'Na dobírku',
      price: '+30 Kč',
      icon: Banknote
    }
  ];

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ');
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2);
    }
    return cleaned;
  };

  const handleCardChange = (field: keyof CardDetails, value: string) => {
    let formattedValue = value;

    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiry') {
      formattedValue = formatExpiry(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    onCardDetailsChange({ ...cardDetails, [field]: formattedValue });

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateCardDetails = (): boolean => {
    if (paymentMethod !== 'card') return true;

    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    // Card number validation (16 digits)
    const cardDigits = cardDetails.cardNumber.replace(/\s/g, '');
    if (!cardDigits || cardDigits.length !== 16) {
      newErrors.cardNumber = 'Číslo karty musí obsahovat 16 číslic';
      isValid = false;
    }

    // Expiry validation
    if (!cardDetails.expiry || !/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) {
      newErrors.expiry = 'Neplatný formát (MM/RR)';
      isValid = false;
    } else {
      const [month, year] = cardDetails.expiry.split('/').map(Number);
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;

      if (month < 1 || month > 12) {
        newErrors.expiry = 'Neplatný měsíc';
        isValid = false;
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.expiry = 'Karta je prošlá';
        isValid = false;
      }
    }

    // CVV validation
    if (!cardDetails.cvv || !/^\d{3}$/.test(cardDetails.cvv)) {
      newErrors.cvv = 'CVV musí obsahovat 3 číslice';
      isValid = false;
    }

    // Card name validation
    if (!cardDetails.cardName.trim()) {
      newErrors.cardName = 'Zadejte jméno na kartě';
      isValid = false;
    }

    setErrors(newErrors);
    setTouched({ cardNumber: true, expiry: true, cvv: true, cardName: true });
    return isValid;
  };

  const handleSubmit = () => {
    if (validateCardDetails()) {
      onSubmit();
    }
  };

  const getShippingName = () => {
    const glsPrice = hasFreeShipping ? 'Zdarma' : '119 Kč';
    const zasilkovnaPrice = hasFreeShipping ? 'Zdarma' : '99 Kč';
    return shippingMethod === 'gls' ? `GLS - ${glsPrice}` : `Zásilkovna - ${zasilkovnaPrice}`;
  };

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

      {/* Shipping Summary */}
      <Collapsible open={isShippingOpen} onOpenChange={setIsShippingOpen}>
        <div className="border border-border rounded-2xl p-4">
          <CollapsibleTrigger className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Způsob doručení</span>
              {isShippingOpen ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEditShipping();
              }}
              className="text-sm text-primary hover:underline"
            >
              Upravit
            </button>
          </CollapsibleTrigger>

          {!isShippingOpen && (
            <p className="text-sm text-muted-foreground mt-2">{getShippingName()}</p>
          )}

          <CollapsibleContent className="pt-3">
            <p className="text-sm text-muted-foreground">{getShippingName()}</p>
          </CollapsibleContent>
        </div>
      </Collapsible>

      {/* Payment Method Selection */}
      <div>
        <h2 className="text-xl font-bold mb-4">Způsob platby</h2>

        <div className="space-y-3">
          {paymentOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = paymentMethod === option.id;

            return (
              <div key={option.id}>
                <button
                  onClick={() => onPaymentChange(option.id)}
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
                  </div>

                  <div className="text-right">
                    <p className={cn(
                      "font-medium",
                      option.id === 'cod' ? "text-muted-foreground" : "text-secondary"
                    )}>
                      {option.price}
                    </p>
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

                {/* Card Details Form - Rendered directly under card option when selected */}
                {option.id === 'card' && isSelected && (
                  <div className="border border-border rounded-2xl p-6 space-y-4 mt-3 ml-4 mr-4 bg-muted/30">
                    <h3 className="font-semibold">Údaje karty</h3>

                    {/* Card Number */}
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Číslo karty</Label>
                      <Input
                        id="cardNumber"
                        value={cardDetails.cardNumber}
                        onChange={(e) => handleCardChange('cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className={cn(errors.cardNumber && touched.cardNumber && "border-destructive")}
                      />
                      {errors.cardNumber && touched.cardNumber && (
                        <p className="text-sm text-destructive">{errors.cardNumber}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {/* Expiry */}
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Konec platnosti</Label>
                        <Input
                          id="expiry"
                          value={cardDetails.expiry}
                          onChange={(e) => handleCardChange('expiry', e.target.value)}
                          placeholder="MM/RR"
                          className={cn(errors.expiry && touched.expiry && "border-destructive")}
                        />
                        {errors.expiry && touched.expiry && (
                          <p className="text-sm text-destructive">{errors.expiry}</p>
                        )}
                      </div>

                      {/* CVV */}
                      <div className="space-y-2">
                        <Label htmlFor="cvv">Bezpečnostní kód</Label>
                        <Input
                          id="cvv"
                          value={cardDetails.cvv}
                          onChange={(e) => handleCardChange('cvv', e.target.value)}
                          placeholder="123"
                          maxLength={3}
                          className={cn(errors.cvv && touched.cvv && "border-destructive")}
                        />
                        {errors.cvv && touched.cvv && (
                          <p className="text-sm text-destructive">{errors.cvv}</p>
                        )}
                      </div>

                      {/* Card Name */}
                      <div className="space-y-2">
                        <Label htmlFor="cardName">Jméno na kartě</Label>
                        <Input
                          id="cardName"
                          value={cardDetails.cardName}
                          onChange={(e) => handleCardChange('cardName', e.target.value.toUpperCase())}
                          placeholder="JAN NOVÁK"
                          className={cn(errors.cardName && touched.cardName && "border-destructive")}
                        />
                        {errors.cardName && touched.cardName && (
                          <p className="text-sm text-destructive">{errors.cardName}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        className="w-full h-14 text-lg font-bold"
        size="lg"
      >
        OBJEDNAT A ZAPLATIT
      </Button>
    </div>
  );
};

export default PaymentStep;
