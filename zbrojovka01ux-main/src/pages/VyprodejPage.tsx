import Layout from '@/components/layout/Layout';
import VyprodejHeroSection from '@/components/home/VyprodejHeroSection';
import NovinkyOblibeneSection from '@/components/home/NovinkyOblibeneSection';
import JerseyCustomizer from '@/components/home/JerseyCustomizer';
import SlevySection from '@/components/home/SlevySection';

const VyprodejPage = () => {
  return (
    <Layout bottomSection={<SlevySection />}>
      <VyprodejHeroSection />
      <NovinkyOblibeneSection />
      <JerseyCustomizer />
    </Layout>
  );
};

export default VyprodejPage;
