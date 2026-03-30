import { Link } from 'react-router-dom';
import pumaEdiceBanner from '@/assets/puma-edice-banner.png';
import kolekceBg from '@/assets/kolekce-bg.png';

const KolekceSection = () => {
  return (
    <section className="relative py-[60px] overflow-hidden">
      {/* Blurred background image */}
      <img
        src={kolekceBg}
        alt=""
        className="absolute inset-0 z-[0] w-full h-full object-cover scale-110"
        style={{ filter: 'blur(30px)' }}
      />

      <div className="relative z-[1] mx-auto px-6 lg:px-12 2xl:px-20">
        <div className="relative w-full aspect-[5/2] rounded-[32px] overflow-hidden">

          {/* Sharp product/lifestyle image — on the RIGHT side */}
          <div
            className="absolute z-[1] right-4 top-4 bottom-4 md:right-6 md:top-6 md:bottom-6 lg:right-8 lg:top-8 lg:bottom-8 rounded-[24px] overflow-hidden"
            style={{ width: 'calc(65% - 16px)' }}
          >
            <img src={pumaEdiceBanner} alt="Puma Edice FC Zbrojovka Brno" className="w-full h-full object-cover" />
          </div>

          {/* Overlapping frosted glass content card — on the LEFT */}
          <div
            className="absolute z-[2] left-4 md:left-8 lg:left-12 top-1/2 -translate-y-1/2 w-[55%] md:w-[44%] lg:w-[40%] rounded-[24px] px-6 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12 flex flex-col justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(245,245,248,0.88) 100%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.15), 0 8px 20px -8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <h2 className="font-extrabold text-[28px] md:text-[38px] lg:text-[48px] text-foreground tracking-[-0.5px] mb-3 md:mb-4 leading-[1.1]">
              Puma Edice
            </h2>
            <p className="text-muted-foreground text-xs md:text-sm lg:text-base leading-relaxed mb-6 md:mb-8 hidden md:block">
              Prozkoumejte exkluzivní kolekci FC&nbsp;Zbrojovka Brno. Limitované kousky pro&nbsp;pravé fanoušky.
            </p>
            <Link
              to="/kolekce/puma-edice"
              className="self-start inline-block bg-primary text-primary-foreground font-extrabold text-sm md:text-base px-8 md:px-10 py-3 md:py-4 rounded-2xl uppercase tracking-[0.06em] hover:bg-primary/90 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out"
            >
              Zobrazit kolekci
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KolekceSection;
