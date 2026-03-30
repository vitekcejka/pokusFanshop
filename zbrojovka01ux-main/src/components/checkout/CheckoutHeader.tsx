import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import zbrojovkaLogo from '@/assets/zbrojovka-logo.png';

const CheckoutHeader = () => {
  return (
    <header className="bg-primary">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img 
            src={zbrojovkaLogo} 
            alt="FC Zbrojovka Brno" 
            className="w-16 h-16 object-contain"
          />
          <span className="text-2xl font-bold text-white">FANSHOP</span>
        </Link>

        {/* Profile Icon */}
        <button className="p-2 hover:opacity-80 rounded-full transition-opacity">
          <User className="w-6 h-6 text-white" />
        </button>
      </div>
    </header>
  );
};

export default CheckoutHeader;
