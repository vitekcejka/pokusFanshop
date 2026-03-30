import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import vyprodejBanner from '@/assets/vyprodej-banner.png';

const VyprodejHeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <img 
        src={vyprodejBanner}
        alt="Zimní výprodej - Slevy až 25%"
        className="w-full h-auto object-cover"
      />
      
      {/* UŠETŘETE AŽ 25% Button Overlay - positioned left */}
      <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 lg:bottom-16 lg:left-16">
        <Button
          variant="hero"
          size="hero"
          onClick={() => navigate('/akce')}
        >
          UŠETŘETE AŽ 25%
        </Button>
      </div>
    </section>
  );
};

export default VyprodejHeroSection;
