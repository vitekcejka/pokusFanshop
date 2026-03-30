import Layout from '@/components/layout/Layout';

const KosikPage = () => {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-foreground uppercase tracking-wide">
            Košík
          </h1>
          <p className="mt-4 text-muted-foreground">
            Váš košík je prázdný
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default KosikPage;