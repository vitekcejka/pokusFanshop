import { ShieldCheck, RotateCcw, CreditCard } from 'lucide-react';

const benefits = [
  { icon: ShieldCheck, text: 'Originální klubový merch' },
  { icon: RotateCcw, text: '30 dní na vrácení' },
  { icon: CreditCard, text: 'Bezpečná platba' },
];

const TrustBenefitsBar = () => {
  return (
    <div className="w-full bg-trustbar py-4">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <div className="flex justify-center items-center gap-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="flex items-center gap-3 text-trustbar-foreground">
                <IconComponent className="w-6 h-6" />
                <span className="font-medium text-sm">{benefit.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustBenefitsBar;
