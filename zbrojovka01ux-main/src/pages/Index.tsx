import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import NovinkySection from '@/components/home/NovinkySection';
import KolekceSection from '@/components/home/KolekceSection';
// import JerseyCustomizer from '@/components/home/JerseyCustomizer';
import SlevySection from '@/components/home/SlevySection';

const Index = () => {
  return (
    <Layout bottomSection={<SlevySection />}>
      <HeroSection />
      <NovinkySection />
      <KolekceSection />
      {/* JerseyCustomizer hidden for now */}
    </Layout>
  );
};

export default Index;