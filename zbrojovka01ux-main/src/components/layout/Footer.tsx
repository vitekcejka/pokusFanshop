import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-background text-foreground">
      <div className="mx-auto px-6 lg:px-12 2xl:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">FC Zbrojovka Brno</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Oficiální fanshop nejslavnějšího brněnského fotbalového klubu. Podpořte svůj tým kvalitním zbožím.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Rychlé odkazy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/dresy" className="opacity-80 hover:opacity-100 transition-opacity">
                  Dresy
                </Link>
              </li>
              <li>
                <Link to="/saly" className="opacity-80 hover:opacity-100 transition-opacity">
                  Šály
                </Link>
              </li>
              <li>
                <Link to="/obleceni" className="opacity-80 hover:opacity-100 transition-opacity">
                  Oblečení
                </Link>
              </li>
              <li>
                <Link to="/doplnky" className="opacity-80 hover:opacity-100 transition-opacity">
                  Doplňky
                </Link>
              </li>
              <li>
                <Link to="/akce" className="opacity-80 hover:opacity-100 transition-opacity">
                  Akce
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Zákaznický servis</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/kontakt" className="opacity-80 hover:opacity-100 transition-opacity">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link to="/doprava" className="opacity-80 hover:opacity-100 transition-opacity">
                  Doprava a platba
                </Link>
              </li>
              <li>
                <Link to="/vraceni" className="opacity-80 hover:opacity-100 transition-opacity">
                  Vrácení zboží
                </Link>
              </li>
              <li>
                <Link to="/faq" className="opacity-80 hover:opacity-100 transition-opacity">
                  Časté dotazy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Email: fanshop@fczbrojovka.cz</li>
              <li>Telefon: +420 123 456 789</li>
              <li>Adresa: Srbská 47a, 612 00 Brno</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-sm opacity-70 gap-4">
          <p>© 2026 FC Zbrojovka Brno. Všechna práva vyhrazena.</p>
          <div className="flex gap-6">
            <Link to="/podminky" className="hover:opacity-100 transition-opacity">
              Obchodní podmínky
            </Link>
            <Link to="/gdpr" className="hover:opacity-100 transition-opacity">
              Ochrana osobních údajů
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
