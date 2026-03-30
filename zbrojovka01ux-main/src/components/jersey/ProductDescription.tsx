const ProductDescription = () => {
  return (
    <section className="py-12 bg-background">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <h2 className="text-2xl font-bold text-foreground uppercase tracking-wide mb-8">
          Popis produktu
        </h2>
        
        <div className="prose prose-lg max-w-none text-foreground">
          <p className="mb-6 leading-relaxed">
            Představujeme oficiální dres FC Zbrojovka Brno pro sezónu 2024/25. Tento dres je vyroben 
            z vysoce kvalitních materiálů a nese autentické klubové znaky. Každý dres je oficiálně 
            licencovaným produktem klubu a představuje dokonalou kombinaci tradice a moderního designu. 
            Ikonické červeno-bílé pruhy symbolizují dlouhou historii klubu a hrdost všech fanoušků 
            Zbrojovky.
          </p>
          
          <p className="mb-6 leading-relaxed">
            Dres je vyroben z prodyšného polyesterového materiálu s technologií odvodu vlhkosti, 
            která zajišťuje maximální pohodlí při nošení. Lehká a elastická tkanina umožňuje volný 
            pohyb a je ideální jak pro aktivní podporu na stadionu, tak pro běžné nošení. Kvalitní 
            švy a zpracování zaručují dlouhou životnost produktu i při častém praní.
          </p>
          
          <p className="leading-relaxed">
            <strong>Složení materiálu:</strong> 100% polyester<br />
            <strong>Údržba:</strong> Prát při 30°C, nesušit v sušičce, nežehlit potisk<br />
            <strong>Velikostní tabulka:</strong> Dres má standardní střih. Doporučujeme vybrat 
            vaši obvyklou velikost. Pro volnější střih zvolte o velikost větší.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;
