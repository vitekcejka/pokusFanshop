interface AvailabilityIndicatorProps {
  stockQuantity?: number;
}

const AvailabilityIndicator = ({ stockQuantity }: AvailabilityIndicatorProps) => {
  return (
    <div className="flex items-center gap-2.5 mt-4 text-base text-foreground">
      <span 
        className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-zbrojovka-blue" 
        aria-hidden="true"
      />
      <span>
        Skladem{stockQuantity !== undefined ? ` ${stockQuantity} ks` : ''} • doručení 5–12 dní
      </span>
    </div>
  );
};

export default AvailabilityIndicator;
