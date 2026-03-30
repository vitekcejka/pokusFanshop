interface ProductDescriptionProps {
  description: string;
  material: string;
  careInstructions: string;
}

const ProductDescription = ({ description, material, careInstructions }: ProductDescriptionProps) => {
  return (
    <section className="py-12 bg-background">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <h2 className="text-2xl font-bold text-foreground uppercase tracking-wide mb-8">
          Popis produktu
        </h2>

        <div className="prose prose-lg max-w-none text-foreground">
          <p className="mb-6 leading-relaxed">{description}</p>

          <p className="leading-relaxed">
            <strong>Složení materiálu:</strong> {material}
            <br />
            <strong>Údržba:</strong> {careInstructions}
            <br />
            <strong>Poznámka:</strong> Oficiální licencovaný produkt FC Zbrojovka Brno
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;
