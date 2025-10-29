// src/components/Navigation.jsx
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Reordenamos el menú: Tienda antes de Suscripción
  const navLinks = [
    { label: "Origen", href: "#origin" },
    { label: "Productos", href: "#products" },
    { label: "Tienda", href: "#shop" },
    { label: "Suscripción", href: "#subscription" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-900/50 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo con transición */}
          <a
            href="#"
            className="font-serif text-3xl md:text-4xl font-bold transition-colors duration-500"
            style={{
              color: scrolled ? "var(--foreground)" : "#ffffff",
            }}
          >
            The Coffee Spot
          </a>

          {/* Navegación de escritorio centrada */}
          <div className="hidden md:flex items-center gap-8 mx-auto">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-lg font-medium text-white transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Iconos */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5 text-white" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5 text-white" />
            </Button>
          </div>

          {/* Menú móvil */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {isOpen && (
        <div className="md:hidden bg-stone-900/70 border-t border-border">
          <div className="px-4 py-4 space-y-3 flex flex-col items-center">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="block text-lg font-medium text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
