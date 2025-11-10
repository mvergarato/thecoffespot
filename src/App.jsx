import { Routes, Route } from "react-router-dom";
import { useRef } from "react";

// Componentes principales
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { OriginSection } from "./components/OriginSection";
import { ProductsSection } from "./components/ProductsSection";
import { ShopSection } from "./components/ShopSection";
import { SubscriptionSection } from "./components/SubscriptionSection";
import { Footer } from "./components/Footer";

// Páginas
import { CheckoutPage } from "./pages/CheckoutPage";
import UserProfile from "./pages/UserProfile"; // 👈 Importación correcta (sin alias @)

// --- Landing Page (home principal) ---
function Landing() {
  const cartRef = useRef(null);

  return (
    <>
      <main className="flex flex-col gap-24 mt-16">
        <HeroSection />
        <OriginSection />
        <ProductsSection cartRef={cartRef} />
        <ShopSection />
        <SubscriptionSection />
      </main>
      <Footer />
    </>
  );
}

// --- App principal ---
function App() {
  const cartRef = useRef(null);

  return (
    <>
      {/* Navbar fija */}
      <Navigation cartRef={cartRef} />

      {/* Rutas principales */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<UserProfile />} /> {/* 👈 Nueva ruta */}
      </Routes>
    </>
  );
}

export default App;
