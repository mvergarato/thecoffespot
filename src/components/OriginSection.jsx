// src/components/OriginSection.jsx
import { Button } from "@/components/ui/button";
import Semillas from "../assets/Semillas.png";
import Servido from "../assets/Servido.jpg";
import Florencia from "../assets/Florencia.jpg";
import Secado from "../assets/Secado.jpg";

export function OriginSection() {
  return (
    <section id="origin" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Texto descriptivo */}
          <div className="space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground text-balance">
              Del grano a tu taza, una historia de dedicación
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              En <span className="font-semibold text-foreground">The Coffee Spot</span>, nuestra historia comienza en las exuberantes tierras altas de Etiopía, donde generaciones de agricultores han perfeccionado el arte de cultivar granos de café. Cada cosecha se selecciona a mano en el punto óptimo de madurez, garantizando que solo las cerezas de mejor calidad lleguen a tu taza.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Trabajamos directamente con las comunidades productoras, fomentando la sostenibilidad, el comercio justo y la ética en la producción. Cada compra que realizas apoya a estos artesanos y su dedicación atemporal por lograr la taza perfecta.
            </p>

            <Button variant="outline" className="mt-4 bg-transparent">
              Conoce Nuestra Historia
            </Button>
          </div>

          {/* Galería de imágenes */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src={Semillas}
                alt="Semillas de café"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
              <img
                src={Servido}
                alt="Café servido"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
            </div>

            <div className="space-y-4 pt-8">
              <img
                src={Florencia}
                alt="Vertido de café"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <img
                src={Secado}
                alt="Secado de granos de café"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
