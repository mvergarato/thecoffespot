// src/components/HeroSection.jsx
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroPhoto from "../assets/HeroPhoto.jpg";

export function HeroSection() {
  const handleSubscribeClick = (e) => {
    e.preventDefault();
    const section = document.querySelector("#subscription");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDiscoverClick = (e) => {
    e.preventDefault();
    const section = document.querySelector("#products");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={HeroPhoto}
        alt="Café en taza"
        className="absolute inset-0 w-full h-full object-cover brightness-110"
      />

      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top, oklch(77.765% 0.02772 87.871) 0%, rgba(0,0,0,0) 70%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl mb-6 text-balance">
          Cada sorbo, una experiencia
        </h1>
        <p className="text-lg sm:text-xl text-shadow-amber-900 drop-shadow-md max-w-2xl mx-auto mb-8 leading-relaxed">
          Disfruta del café premium, cultivado con pasión y pensado para quienes buscan el sabor perfecto en cada taza.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
            onClick={handleDiscoverClick}
          >
            Descubre Nuestro Café
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-2 bg-transparent text-white hover:bg-white/10"
            onClick={handleSubscribeClick}
          >
            Suscríbete Ahora
          </Button>
        </div>
      </div>
    </section>
  );
}
