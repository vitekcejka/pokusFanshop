import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import SlevySection from '@/components/home/SlevySection';

const CategoryPage = () => {
  const params = useParams();
  const pathParts = Object.values(params).filter(Boolean);
  
  // Build breadcrumb-style title
  const title = pathParts
    .map(part => part?.charAt(0).toUpperCase() + part?.slice(1))
    .join(' / ');

  return (
    <Layout bottomSection={<SlevySection />}>
      <div className="min-h-[60vh] flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground uppercase tracking-wide">
            {title || 'Kategorie'}
          </h1>
          <p className="mt-4 text-muted-foreground">
            Obsah této stránky bude brzy doplněn
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default CategoryPage;