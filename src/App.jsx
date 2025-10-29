// src/App.jsx
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { OriginSection } from './components/OriginSection';
import { ProductsSection } from './components/ProductsSection';
import { ShopSection } from './components/ShopSection';
import { SubscriptionSection } from './components/SubscriptionSection';
import { Footer } from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="font-sans bg-background text-foreground antialiased">
      {/* Navegación fija arriba */}
      <Navigation />

      {/* Secciones principales */}
      <main className="flex flex-col gap-24">
        <HeroSection />
        <OriginSection />
        <ProductsSection />
        <ShopSection />
        <SubscriptionSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
