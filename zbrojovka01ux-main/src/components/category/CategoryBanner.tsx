interface CategoryBannerProps {
  title: string;
  description?: string;
}

const CategoryBanner = ({ title, description }: CategoryBannerProps) => {
  // Puma Edice image ratio: ~1.8:1 (910px × 504px in 520px container)
  // At 320px container with 8px insets top/bottom → image height = 304px → width = ~547px
  // In a 1400px container that's ~39%

  return (
    <section className="relative py-[9px] overflow-hidden">
      {/* Blurred gradient background */}
      <div
        className="absolute left-0 right-0 z-[0] scale-110 bg-gradient-to-bl from-primary via-primary/70 to-secondary/30"
        style={{ filter: 'blur(60px)', top: '5%', bottom: '5%' }}
      />

      <div className="relative z-[1] mx-auto px-6 lg:px-12 2xl:px-20">
        <div className="relative w-full aspect-[3/1] rounded-[32px] overflow-hidden">

          {/* Image — LEFT side */}
          <div
            className="absolute z-[1] rounded-[24px] overflow-hidden bg-gradient-to-bl from-primary via-primary/80 to-secondary/40 flex items-center justify-center"
            style={{ left: '3%', top: '12%', bottom: '12%', width: '48%' }}
          >
            <span className="text-white/40 text-sm font-medium tracking-wide">Category Image</span>
          </div>

          {/* Text card — RIGHT side */}
          <div
            className="absolute z-[2] top-1/2 -translate-y-1/2 rounded-[24px] px-5 py-6 md:px-7 md:py-7 lg:px-9 lg:py-9 flex flex-col justify-center"
            style={{
              left: '44%',
              right: '3%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(245,245,248,0.88) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.15), 0 8px 20px -8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <h2 className="font-extrabold text-[20px] md:text-[28px] lg:text-[36px] text-foreground tracking-[-0.5px] leading-[1.1]">
              {title}
            </h2>
            {description && (
              <p className="text-muted-foreground text-[10px] md:text-sm lg:text-base leading-relaxed mt-2 md:mt-3 hidden md:block">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryBanner;
