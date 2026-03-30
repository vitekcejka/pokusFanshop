import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ProductGallery from '@/components/product/ProductGallery';
import ProductDetails from '@/components/product/ProductDetails';
import TrustBenefitsBar from '@/components/jersey/TrustBenefitsBar';
import ScarfOutfitSection from '@/components/scarf/ScarfOutfitSection';
import SlevySection from '@/components/home/SlevySection';
import { useShopifyProduct } from '@/hooks/useShopifyProducts';
import { Skeleton } from '@/components/ui/skeleton';

const GenericProductDetailPage = () => {
  const { productSlug } = useParams();

  const { data: product, isLoading } = useShopifyProduct(productSlug);

  if (isLoading) {
    return (
      <Layout bottomSection={<SlevySection />}>
        <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-4">
          <Skeleton className="h-4 w-48 mb-4" />
        </div>
        <div className="mx-auto px-6 lg:px-12 2xl:px-20 pb-12">
          <div className="grid grid-cols-5 gap-12">
            <div className="col-span-3">
              <Skeleton className="aspect-square w-full rounded-lg" />
            </div>
            <div className="col-span-2 space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-12 w-full mt-8" />
              <Skeleton className="h-14 w-full mt-4" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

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
          <span>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Product Section - 50/50 Split */}
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 pb-12">
        <div className="grid grid-cols-5 gap-12">
          <div className="col-span-3">
            <ProductGallery productName={product.name} image={product.image} images={product.images} />
          </div>
          <div className="col-span-2">
            <ProductDetails
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              sizes={product.sizes}
              availableSizes={product.availableSizes}
              allSizes={product.allSizes}
              allAvailableSizes={product.allAvailableSizes}
              productType={product.productType || 'doplnky'}
              description={product.description}
              descriptionHtml={product.descriptionHtml}
              material={product.material}
              careInstructions={product.careInstructions}
              stockQuantity={product.stockQuantity}
            />
          </div>
        </div>
      </div>

      <TrustBenefitsBar />
      <ScarfOutfitSection />
    </Layout>
  );
};

export default GenericProductDetailPage;
