import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export interface ContactDetails {
  firstName: string;
  lastName: string;
  street: string;
  houseNumber: string;
  city: string;
  postalCode: string;
  country: string;
  email: string;
  phone: string;
}

interface ContactDetailsStepProps {
  details: ContactDetails;
  onChange: (details: ContactDetails) => void;
  onNext: () => void;
}

interface FieldError {
  [key: string]: string;
}

const ContactDetailsStep = ({ details, onChange, onNext }: ContactDetailsStepProps) => {
  const [errors, setErrors] = useState<FieldError>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const handleChange = (field: keyof ContactDetails, value: string) => {
    // Auto-prefix phone number with +420
    if (field === 'phone') {
      if (value && !value.startsWith('+420') && !value.startsWith('+')) {
        value = '+420 ' + value.replace(/^\+420\s*/, '');
      }
    }

    onChange({ ...details, [field]: value });
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateField = (field: keyof ContactDetails, value: string): string => {
    if (!value.trim()) {
      return 'Toto pole je povinné';
    }

    switch (field) {
      case 'email':
        if (!value.includes('@')) {
          return 'Neplatná emailová adresa';
        }
        break;
      case 'postalCode':
        if (!/^\d{5}$/.test(value.replace(/\s/g, ''))) {
          return 'PSČ musí obsahovat 5 číslic';
        }
        break;
      case 'phone':
        const phoneDigits = value.replace(/\D/g, '');
        if (phoneDigits.length < 9) {
          return 'Neplatné telefonní číslo';
        }
        break;
    }

    return '';
  };

  const validateAll = (): boolean => {
    const newErrors: FieldError = {};
    let isValid = true;

    (Object.keys(details) as Array<keyof ContactDetails>).forEach(field => {
      const error = validateField(field, details[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(Object.keys(details).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return isValid;
  };

  const handleSubmit = () => {
    if (validateAll()) {
      onNext();
    }
  };

  const isFormValid = () => {
    return Object.values(details).every(v => v.trim() !== '');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Kontaktní údaje</h2>

      <div className="grid grid-cols-2 gap-4">
        {/* First Name */}
        <div className="space-y-2">
          <Label htmlFor="firstName">Křestní jméno *</Label>
          <Input
            id="firstName"
            value={details.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className={cn(errors.firstName && touched.firstName && "border-destructive")}
          />
          {errors.firstName && touched.firstName && (
            <p className="text-sm text-destructive">{errors.firstName}</p>
          )}
        </div>

        {/* Last Name */}
        <div className="space-y-2">
          <Label htmlFor="lastName">Příjmení *</Label>
          <Input
            id="lastName"
            value={details.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className={cn(errors.lastName && touched.lastName && "border-destructive")}
          />
          {errors.lastName && touched.lastName && (
            <p className="text-sm text-destructive">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Street */}
        <div className="space-y-2 col-span-2">
          <Label htmlFor="street">Ulice *</Label>
          <Input
            id="street"
            value={details.street}
            onChange={(e) => handleChange('street', e.target.value)}
            className={cn(errors.street && touched.street && "border-destructive")}
          />
          {errors.street && touched.street && (
            <p className="text-sm text-destructive">{errors.street}</p>
          )}
        </div>

        {/* House Number */}
        <div className="space-y-2">
          <Label htmlFor="houseNumber">Číslo popisné *</Label>
          <Input
            id="houseNumber"
            value={details.houseNumber}
            onChange={(e) => handleChange('houseNumber', e.target.value)}
            className={cn(errors.houseNumber && touched.houseNumber && "border-destructive")}
          />
          {errors.houseNumber && touched.houseNumber && (
            <p className="text-sm text-destructive">{errors.houseNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* City */}
        <div className="space-y-2">
          <Label htmlFor="city">Město *</Label>
          <Input
            id="city"
            value={details.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className={cn(errors.city && touched.city && "border-destructive")}
          />
          {errors.city && touched.city && (
            <p className="text-sm text-destructive">{errors.city}</p>
          )}
        </div>

        {/* Postal Code */}
        <div className="space-y-2">
          <Label htmlFor="postalCode">PSČ *</Label>
          <Input
            id="postalCode"
            value={details.postalCode}
            onChange={(e) => handleChange('postalCode', e.target.value.replace(/\D/g, '').slice(0, 5))}
            className={cn(errors.postalCode && touched.postalCode && "border-destructive")}
            maxLength={5}
          />
          {errors.postalCode && touched.postalCode && (
            <p className="text-sm text-destructive">{errors.postalCode}</p>
          )}
        </div>
      </div>

      {/* Country */}
      <div className="space-y-2">
        <Label htmlFor="country">Země *</Label>
        <Select
          value={details.country || 'cz'}
          onValueChange={(value) => handleChange('country', value)}
        >
          <SelectTrigger className={cn(errors.country && touched.country && "border-destructive")}>
            <SelectValue placeholder="Vyberte zemi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cz">Česká republika</SelectItem>
          </SelectContent>
        </Select>
        {errors.country && touched.country && (
          <p className="text-sm text-destructive">{errors.country}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={details.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={cn(errors.email && touched.email && "border-destructive")}
          />
          {errors.email && touched.email && (
            <p className="text-sm text-destructive">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">Telefon *</Label>
          <Input
            id="phone"
            type="tel"
            value={details.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+420"
            className={cn(errors.phone && touched.phone && "border-destructive")}
          />
          {errors.phone && touched.phone && (
            <p className="text-sm text-destructive">{errors.phone}</p>
          )}
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!isFormValid()}
        className="w-full h-14 text-lg font-bold"
        size="lg"
      >
        POKRAČOVAT NA DOPRAVU
      </Button>
    </div>
  );
};

export default ContactDetailsStep;
