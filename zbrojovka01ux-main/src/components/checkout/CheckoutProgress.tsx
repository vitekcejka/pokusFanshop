import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckoutProgressProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

const steps = [
  { id: 1, name: 'Přihlášení' },
  { id: 2, name: 'Kontaktní údaje' },
  { id: 3, name: 'Doprava' },
  { id: 4, name: 'Platba' },
];

const CheckoutProgress = ({ currentStep, onStepClick }: CheckoutProgressProps) => {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          {/* Step circle */}
          <button
            onClick={() => step.id < currentStep && onStepClick(step.id)}
            disabled={step.id > currentStep}
            className={cn(
              "flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm transition-all",
              step.id < currentStep && "bg-primary text-white cursor-pointer hover:bg-primary/90",
              step.id === currentStep && "bg-primary text-white",
              step.id > currentStep && "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            {step.id < currentStep ? (
              <Check className="w-5 h-5" />
            ) : (
              step.id
            )}
          </button>

          {/* Step name */}
          <span
            className={cn(
              "ml-2 text-sm font-medium",
              step.id <= currentStep ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {step.name}
          </span>

          {/* Connecting line */}
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-10 h-0.5 mx-3",
                step.id < currentStep ? "bg-primary" : "bg-muted"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default CheckoutProgress;
