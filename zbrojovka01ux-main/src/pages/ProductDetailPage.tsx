import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { salyProducts } from '@/lib/products';
import ScarfGallery from '@/components/scarf/ScarfGallery';
import ScarfDetails from '@/components/scarf/ScarfDetails';
import TrustBenefitsBar from '@/components/jersey/TrustBenefitsBar';
import ScarfOutfitSection from '@/components/scarf/ScarfOutfitSection';

import SlevySection from '@/components/home/SlevySection';

const ProductDetailPage = () => {
  const { productSlug } = useParams();
  
  // Find product by slug
  const product = salyProducts.find(p => p.slug === productSlug);

  if (!product) {
    return (
      <Layout bottomSection={<SlevySection />}>
        <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Produkt nenalezen</h1>
          <p className="text-muted-foreground">Tento produkt neexistuje nebo byl odstraněn.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout bottomSection={<SlevySection />}>
      {/* Breadcrumb */}
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-4">
        <nav className="text-sm text-muted-foreground">
          <span>Šály</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Product Section - 50/50 Split */}
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 pb-12">
        <div className="grid grid-cols-5 gap-12">
          {/* Left - Gallery */}
          <div className="col-span-3">
          <ScarfGallery 
            productName={product.name} 
            color={product.color}
            image={product.image}
          />
          </div>

          <div className="col-span-2">
          <ScarfDetails 
            name={product.name} 
            price={product.price}
            image={product.image}
          />
          </div>
        </div>
      </div>

      {/* Trust Benefits Bar */}
      <TrustBenefitsBar />

      {/* Get the Look Section */}
      <ScarfOutfitSection />

    </Layout>
  );
};

export default ProductDetailPage;
