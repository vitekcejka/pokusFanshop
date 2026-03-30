import { getResultText } from '@/lib/products';

interface CategoryHeaderProps {
  title: string;
  productCount: number;
}

const CategoryHeader = ({ title, productCount }: CategoryHeaderProps) => {
  return (
    <div className="bg-background py-8 px-6 border-b border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline gap-4">
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          <span className="text-lg text-muted-foreground">|</span>
          <span className="text-lg text-muted-foreground">{getResultText(productCount)}</span>
        </div>
      </div>
    </div>
  );
};

export default CategoryHeader;
