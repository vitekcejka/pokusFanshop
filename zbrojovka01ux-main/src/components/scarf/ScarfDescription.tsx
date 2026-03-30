const ScarfDescription = () => {
  return (
    <section className="py-12 bg-background">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <h2 className="text-2xl font-bold text-foreground uppercase tracking-wide mb-8">
          Popis produktu
        </h2>
        
        <div className="prose prose-lg max-w-none text-foreground">
          <p className="mb-6 leading-relaxed">
            Oficiální šála FC Zbrojovka Brno vyrobená z kvalitních materiálů v klubových barvách. 
            Šála je zdobena klubovým logem a nápisem FC ZBROJOVKA BRNO. Ideální doplněk pro 
            každého fanouška, který chce podpořit svůj tým na stadionu i mimo něj.
          </p>
          
          <p className="mb-6 leading-relaxed">
            Vyrobeno z měkkého akrylu, který zajišťuje pohodlí a teplo i v chladných dnech. 
            Šála má klasický střih a univerzální velikost, která padne každému. Délka šály 
            umožňuje různé způsoby nošení - přes ramena, kolem krku nebo uvázanou.
          </p>
          
          <p className="leading-relaxed">
            <strong>Složení materiálu:</strong> 100% akryl<br />
            <strong>Rozměry:</strong> 140 cm × 18 cm<br />
            <strong>Údržba:</strong> Prát v pračce na 30°C, nesušit v sušičce<br />
            <strong>Poznámka:</strong> Oficiální licencovaný produkt FC Zbrojovka Brno
          </p>
        </div>
      </div>
    </section>
  );
};

export default ScarfDescription;
