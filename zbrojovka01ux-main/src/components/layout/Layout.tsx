import { ReactNode, useState, useEffect } from 'react';
import TrustBar from './TrustBar';
import Navigation from './Navigation';
import SponsorsSection from './SponsorsSection';
import Footer from './Footer';
import GradientBottomWrapper from './GradientBottomWrapper';
interface LayoutProps {
  children: ReactNode;
  bottomSection?: ReactNode;
}
const TRUST_BAR_HEIGHT = 40; // Height of trust bar in pixels

const Layout = ({
  children,
  bottomSection
}: LayoutProps) => {
  const [isNavSticky, setIsNavSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsNavSticky(scrollPosition > TRUST_BAR_HEIGHT);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="min-h-screen flex flex-col bg-background">
      <TrustBar />
      <Navigation isSticky={isNavSticky} />
      {/* Add padding when nav becomes sticky to prevent content jump */}
      <main className={`flex-1 bg-background ${isNavSticky ? 'pt-16' : ''}`}>
        {children}
      </main>
      <GradientBottomWrapper showTopBubbles={!!bottomSection}>
        {bottomSection}
        <SponsorsSection />
        <Footer />
      </GradientBottomWrapper>
    </div>;
};
export default Layout;