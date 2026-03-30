const sponsors = Array.from({
  length: 9
}, (_, i) => ({
  id: i + 1,
  name: `Sponsor ${i + 1}`
}));
const SponsorsSection = () => {
  return <section className="py-8 overflow-hidden bg-background">
      <div className="relative">
        <div className="flex animate-scroll">
          {/* Duplicate sponsors for infinite loop effect */}
          {[...sponsors, ...sponsors].map((sponsor, index) => <div key={`${sponsor.id}-${index}`} className="flex-shrink-0 w-48 h-20 mx-4 bg-muted backdrop-blur-sm border border-border rounded flex items-center justify-center shadow-lg">
              <span className="text-foreground/70 font-medium text-sm">{sponsor.name}</span>
            </div>)}
        </div>
      </div>
    </section>;
};
export default SponsorsSection;