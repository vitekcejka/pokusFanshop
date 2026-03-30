import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroBanner from '@/assets/hero-banner.png';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <img 
        src={heroBanner}
        alt="FC Zbrojovka Brno - S pruhama za postupem!"
        className="w-full h-auto object-cover"
      />
      
      {/* KOUPIT Button Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:bottom-12 lg:bottom-16">
        <Button
          variant="hero"
          size="hero"
          onClick={() => navigate('/dresy')}
        >
          KOUPIT
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;