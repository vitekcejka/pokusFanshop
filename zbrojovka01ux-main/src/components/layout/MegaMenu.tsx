import { Link } from 'react-router-dom';
import salyMuzi from '@/assets/saly-muzi.png';
import salyZeny from '@/assets/saly-zeny.png';
import salyDeti from '@/assets/saly-deti.png';

interface Category {
  name: string;
  subcategories: string[];
}

interface MegaMenuProps {
  categories: Category[];
  baseHref: string;
  onClose: () => void;
  isDresyMenu?: boolean;
  isSalyMenu?: boolean;
  isKolekceMenu?: boolean;
  isObleceniMenu?: boolean;
}

const slugify = (text: string) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
};

// Map Czech gender names to URL-friendly format
const genderToParam = (gender: string): string => {
  const map: Record<string, string> = {
    'Muži': 'muzi',
    'Ženy': 'zeny',
    'Děti': 'deti',
  };
  return map[gender] || slugify(gender);
};

// Map category names to jersey type param
const categoryToTypeParam = (category: string): string => {
  const map: Record<string, string> = {
    'Domácí': 'domaci',
    'Venkovní': 'venkovni',
    'Alternativní': 'alternativni',
  };
  return map[category] || slugify(category);
};

// Šály menu images
const salyImages: Record<string, string> = {
  'Muži': salyMuzi,
  'Ženy': salyZeny,
  'Děti': salyDeti,
};

const MegaMenu = ({ categories, baseHref, onClose, isDresyMenu = false, isSalyMenu = false, isKolekceMenu = false, isObleceniMenu = false }: MegaMenuProps) => {
  // Check if this is Čepice menu
  const isCepiceMenu = baseHref === '/cepice';

  // Special layout for Kolekce and Oblečení menu with 4 images
  if (isKolekceMenu || isObleceniMenu) {
    return (
      <div 
        className="absolute left-0 right-0 bg-nav-dropdown animate-slide-down"
        onMouseLeave={onClose}
      >
        <div className="mx-auto px-4 lg:px-12 2xl:px-20 pt-3 pb-6">
          <div className="grid grid-cols-4 gap-6">
            {categories.map((category) => {
              const href = `${baseHref}/${slugify(category.name)}`;
              
              return (
                <Link
                  key={category.name}
                  to={href}
                  className="group text-center block"
                  onClick={onClose}
                >
                  <div className="overflow-hidden rounded-3xl mb-3 aspect-[4/3]">
                    <div className="w-full h-full bg-white transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="text-nav-dropdown-foreground font-bold text-[28px] uppercase tracking-[2px] hover:underline hover:decoration-white transition-all">
                    {category.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Special layout for Šály, Čepice, and Dresy menu with images
  if (isSalyMenu || isCepiceMenu || isDresyMenu) {
    return (
      <div 
        className="absolute left-0 right-0 bg-nav-dropdown animate-slide-down"
        onMouseLeave={onClose}
      >
        <div className="mx-auto px-4 lg:px-12 2xl:px-20 pt-3 pb-6">
          <div className="grid grid-cols-3 gap-6">
            {categories.map((category) => {
              const href = isDresyMenu 
                ? `/dresy?type=${categoryToTypeParam(category.name)}`
                : `${baseHref}/${genderToParam(category.name)}`;
              
              return (
                <Link
                  key={category.name}
                  to={href}
                  className="group text-center block"
                  onClick={onClose}
                >
                  <div className="overflow-hidden rounded-3xl mb-3 aspect-[4/3]">
                    {isSalyMenu ? (
                      <img 
                        src={salyImages[category.name]} 
                        alt={category.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-white transition-transform duration-300 group-hover:scale-110" />
                    )}
                  </div>
                  <span className="text-nav-dropdown-foreground font-bold text-[28px] uppercase tracking-[2px] hover:underline hover:decoration-white transition-all">
                    {category.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (isDresyMenu) {
    // Special layout for Dresy menu - navigates to /dresy with query params
    return (
      <div 
        className="absolute left-0 right-0 bg-nav-dropdown animate-slide-down"
        onMouseLeave={onClose}
      >
        <div className="mx-auto px-8 lg:px-12 2xl:px-20 pt-4 pb-12">
          <div className="flex justify-start gap-24">
            {categories.map((category) => (
              <div key={category.name} className="text-left">
                <Link 
                  to={`/dresy?type=${categoryToTypeParam(category.name)}&gender=muzi`}
                  className="text-nav-dropdown-foreground font-bold text-[24px] uppercase tracking-wide hover:opacity-80 transition-opacity"
                  onClick={onClose}
                >
                  {category.name}
                </Link>
                {category.subcategories.length > 0 && (
                <ul className="mt-4 space-y-2">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <Link 
                          to={`/dresy?type=${categoryToTypeParam(category.name)}&gender=${genderToParam(sub)}`}
                          className="text-nav-dropdown-foreground/90 text-[20px] font-normal leading-[1.8] hover:opacity-80 transition-opacity"
                          onClick={onClose}
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default layout for other menus (Doplňky, Oblečení)
  return (
    <div 
      className="absolute left-0 right-0 bg-nav-dropdown animate-slide-down"
      onMouseLeave={onClose}
    >
      <div className="mx-auto px-4 lg:px-12 2xl:px-20 pt-3 pb-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Categories columns - span first 2 columns, split into 4 equal sections */}
          <div className="col-span-2 grid grid-cols-4 gap-4 pl-[16px]">
            {categories.map((category) => (
              <div key={category.name} className="text-left">
                <Link 
                  to={`${baseHref}/${slugify(category.name)}`}
                  className="text-nav-dropdown-foreground font-bold text-[28px] uppercase tracking-[2px] hover:underline hover:decoration-white transition-all"
                  onClick={onClose}
                >
                  {category.name}
                </Link>
                {category.subcategories.length > 0 && (
                  <ul className="mt-[14px] flex flex-col gap-[14px]">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <Link 
                          to={`${baseHref}/${slugify(category.name)}/${slugify(sub)}`}
                          className="text-nav-dropdown-foreground/90 text-[15px] font-bold tracking-[0.6px] leading-[1.4] hover:underline hover:decoration-white transition-all"
                          onClick={onClose}
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          
          {/* White rectangle placeholder - same position as right image in Šály */}
          <div className="overflow-hidden rounded-3xl aspect-[4/3]">
            <div className="w-full h-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
