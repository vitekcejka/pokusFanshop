import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, User, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import MegaMenu from "./MegaMenu";
import SearchOverlay from "./SearchOverlay";
import zbrojovkaLogo from "@/assets/zbrojovka-logo.png";

const menuItems = [
  { label: "Akce", href: "/akce", hasDropdown: false },
  {
    label: "Dresy",
    href: "/dresy",
    hasDropdown: true,
    categories: [
      { name: "Domácí", subcategories: [] },
      { name: "Venkovní", subcategories: [] },
      { name: "Alternativní", subcategories: [] },
    ],
  },
  {
    label: "Šály",
    href: "/saly",
    hasDropdown: true,
    categories: [
      { name: "Muži", subcategories: [] },
      { name: "Ženy", subcategories: [] },
      { name: "Děti", subcategories: [] },
    ],
  },
  {
    label: "Čepice",
    href: "/cepice",
    hasDropdown: true,
    categories: [
      { name: "Muži", subcategories: [] },
      { name: "Ženy", subcategories: [] },
      { name: "Děti", subcategories: [] },
    ],
  },
  {
    label: "Kolekce",
    href: "/kolekce",
    hasDropdown: true,
    categories: [
      { name: "Puma Edice", subcategories: [] },
      { name: "Nový Start", subcategories: [] },
      { name: "FC Boby Brno", subcategories: [] },
      { name: "1913", subcategories: [] },
    ],
  },
  {
    label: "Oblečení",
    href: "/obleceni",
    hasDropdown: true,
    categories: [
      { name: "Muži", subcategories: [] },
      { name: "Ženy", subcategories: [] },
      { name: "Děti", subcategories: [] },
      { name: "Nejmenší", subcategories: [] },
    ],
  },
  {
    label: "Doplňky",
    href: "/doplnky",
    hasDropdown: true,
    categories: [
      { name: "Na sebe", subcategories: ["Ponožky", "Šátky", "Šperky a hodinky", "Náramky", "Pásek"] },
      {
        name: "Domov",
        subcategories: [
          "Sklenice a hrnečky",
          "Osušky a ručníky",
          "Ložnicový textil",
          "Kuchyňské doplňky",
          "Pantofle",
          "Župan",
        ],
      },
      { name: "Stadion", subcategories: ["Podsedák", "Deky", "Vlajky a praporky", "Plakáty", "Míče"] },
      {
        name: "Suvenýry",
        subcategories: [
          "Batohy",
          "Peněženky",
          "Lahve",
          "Klíčenky a magnety",
          "Auto doplňky",
          "Pro děti",
          "Propisky",
        ],
      },
    ],
  },
];

interface NavigationProps {
  isSticky?: boolean;
}

const Navigation = ({ isSticky = false }: NavigationProps) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { openCart, cartItemCount } = useCart();

  const handleMenuEnter = (label: string) => {
    const item = menuItems.find((m) => m.label === label);
    if (item?.hasDropdown) {
      setActiveMenu(label);
    }
  };

  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  const activeItem = menuItems.find((m) => m.label === activeMenu);

  return (
    <nav
      className={`w-full bg-primary z-[100] transition-all duration-500 ease-in-out ${
        isSticky ? "fixed top-0 left-0 right-0 shadow-md" : "relative"
      }`}
      onMouseLeave={handleMenuLeave}
    >
      <div className="mx-auto px-6 lg:px-12 2xl:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Left - Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-4">
            <img src={zbrojovkaLogo} alt="FC Zbrojovka Brno" className="w-16 h-16 object-contain" />
            <span className="text-2xl font-bold text-white">FANSHOP</span>
          </Link>

          {/* Center - Menu */}
          <div className="flex items-center gap-10">
            {menuItems.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => handleMenuEnter(item.label)}>
                <Link
                  to={item.href}
                  className={`text-white font-bold text-base uppercase tracking-wide py-6 inline-block transition-colors hover:opacity-80 ${
                    activeMenu === item.label ? "opacity-80" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>

          {/* Right - Icons */}
          <div className="flex items-center gap-6">
            <button className="text-white hover:opacity-80 transition-opacity" aria-label="Hledat" onClick={() => setIsSearchOpen(true)}>
              <Search className="w-6 h-6" />
            </button>
            <button className="text-white hover:opacity-80 transition-opacity" aria-label="Profil">
              <User className="w-6 h-6" />
            </button>
            <button
              className="relative text-white hover:opacity-80 transition-opacity"
              onClick={openCart}
              aria-label="Košík"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown */}
      {activeMenu && activeItem?.categories && (
        <MegaMenu
          categories={activeItem.categories}
          baseHref={activeItem.href}
          onClose={handleMenuLeave}
          isDresyMenu={activeItem.label === "Dresy"}
          isSalyMenu={activeItem.label === "Šály"}
          isKolekceMenu={activeItem.label === "Kolekce"}
          isObleceniMenu={activeItem.label === "Oblečení"}
        />
      )}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </nav>
  );
};

export default Navigation;
