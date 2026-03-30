import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import AkcePage from "./pages/AkcePage";
import DoporucujemePage from "./pages/DoporucujemePage";
import VyprodejPage from "./pages/VyprodejPage";

import KosikPage from "./pages/KosikPage";
import PokladnaPage from "./pages/PokladnaPage";
import CategoryPage from "./pages/CategoryPage";
import DresyPage from "./pages/DresyPage";
import SalyPage from "./pages/SalyPage";
import CepicePage from "./pages/CepicePage";
import ObleceniPage from "./pages/ObleceniPage";
import DoplnkyPage from "./pages/DoplnkyPage";
import KolekcePage from "./pages/KolekcePage";
import NovinkyPage from "./pages/NovinkyPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import GenericProductDetailPage from "./pages/GenericProductDetailPage";
import NotFound from "./pages/NotFound";
import CartSidebar from "@/components/cart/CartSidebar";
import { useCartSync } from "@/hooks/useCartSync";

const queryClient = new QueryClient();

const AppContent = () => {
  useCartSync();
  return (
    <>
      <ScrollToTop />
      <CartSidebar />
      <Routes>
        <Route path="/" element={<Index />} />
        
        {/* Special pages */}
        <Route path="/akce" element={<AkcePage />} />
        <Route path="/akce/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/doporucujeme" element={<DoporucujemePage />} />
        <Route path="/doporucujeme/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/vyprodej" element={<VyprodejPage />} />
        
        <Route path="/kosik" element={<KosikPage />} />
        <Route path="/pokladna" element={<PokladnaPage />} />
        
        {/* Dresy routes */}
        <Route path="/dresy/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/dresy" element={<DresyPage />} />
        <Route path="/dresy/:type" element={<DresyPage />} />
        <Route path="/dresy/:type/:gender" element={<DresyPage />} />
        
        {/* Generic product detail route */}
        <Route path="/produkt/:productSlug" element={<GenericProductDetailPage />} />
        
        {/* Šály routes */}
        <Route path="/saly/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/saly/:category" element={<SalyPage />} />
        <Route path="/saly" element={<SalyPage />} />
        
        {/* Kolekce routes */}
        <Route path="/kolekce" element={<KolekcePage />} />
        <Route path="/kolekce/:slug" element={<KolekcePage />} />
        <Route path="/kolekce/produkt/:productSlug" element={<GenericProductDetailPage />} />
        
        {/* Čepice routes */}
        <Route path="/cepice/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/cepice" element={<CepicePage />} />
        <Route path="/cepice/:category" element={<CepicePage />} />
        
        {/* Oblečení routes */}
        <Route path="/obleceni/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/obleceni" element={<ObleceniPage />} />
        <Route path="/obleceni/:category" element={<ObleceniPage />} />
        
        {/* Doplňky routes */}
        <Route path="/doplnky/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/doplnky" element={<DoplnkyPage />} />
        <Route path="/doplnky/:category" element={<DoplnkyPage />} />
        <Route path="/doplnky/:category/:subcategory" element={<DoplnkyPage />} />
        
        {/* Novinky routes */}
        <Route path="/novinky/produkt/:productSlug" element={<GenericProductDetailPage />} />
        <Route path="/novinky" element={<NovinkyPage />} />
        
        {/* Other pages */}
        <Route path="/oblibene" element={<CategoryPage />} />
        <Route path="/kontakt" element={<CategoryPage />} />
        <Route path="/doprava" element={<CategoryPage />} />
        <Route path="/vraceni" element={<CategoryPage />} />
        <Route path="/faq" element={<CategoryPage />} />
        <Route path="/podminky" element={<CategoryPage />} />
        <Route path="/gdpr" element={<CategoryPage />} />
        
        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
