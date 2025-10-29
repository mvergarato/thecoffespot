// src/components/Footer.jsx
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Secciones principales */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Branding */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">The Coffee Spot</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Café artesanal premium, tostado con pasión y cuidado. Cada taza cuenta su propia historia.
            </p>
          </div>

          {/* Tienda */}
          <div>
            <h4 className="font-semibold mb-4">Tienda</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {["Cafés", "Equipamiento", "Accesorios", "Sets de Regalo"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nosotros */}
          <div>
            <h4 className="font-semibold mb-4">Nosotros</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {["Nuestra Historia", "Sostenibilidad", "Venta al por mayor", "Contacto"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Conecta */}
          <div>
            <h4 className="font-semibold mb-4">Conéctate</h4>
            <div className="flex gap-4 mb-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="hover:text-primary-foreground/80 transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="text-sm text-primary-foreground/80">
              Suscríbete a nuestra newsletter y recibe ofertas exclusivas, novedades y tips para disfrutar tu café al máximo.
            </p>
          </div>
        </div>

        {/* Footer base */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/80">
          <p>&copy; 2025 The Coffee Spot. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
