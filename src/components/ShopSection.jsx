// src/components/ShopSection.jsx
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";
import PourOver from "../assets/PourOver.png";
import Prensa from "../assets/Prensa.png";
import Tazas from "../assets/Tazas.png";
import Molino from "../assets/Molino.png";
import Termica from "../assets/Termica.png";
import Aeropress from "../assets/Aeropress.png";

const shopItems = [
  {
    id: 1,
    name: "Set Pour Over",
    category: "Equipamiento",
    price: "45,00€",
    image: PourOver,
    description:
      "Todo lo necesario para un vertido preciso y un café con cuerpo y aroma impecable.",
  },
  {
    id: 2,
    name: "Prensa Francesa",
    category: "Equipamiento",
    price: "38,00€",
    image: Prensa,
    description:
      "Diseño de vidrio templado y acero inoxidable para una infusión rica y profunda.",
  },
  {
    id: 3,
    name: "Set de Tazas de Cerámica",
    category: "Accesorios",
    price: "32,00€",
    image: Tazas,
    description:
      "Hechas a mano, perfectas para realzar el aroma y mantener la temperatura ideal.",
  },
  {
    id: 4,
    name: "Molino de Café Manual",
    category: "Equipamiento",
    price: "89,00€",
    image: Molino,
    description:
      "Muelas de acero y ajuste preciso para obtener una molienda uniforme y consistente.",
  },
  {
    id: 5,
    name: "Taza Térmica para Viaje",
    category: "Accesorios",
    price: "28,00€",
    image: Termica,
    description:
      "Diseñada para acompañarte, conserva el calor sin alterar el sabor de tu café.",
  },
  {
    id: 6,
    name: "Aeropress",
    category: "Equipamiento",
    price: "35,00€",
    image: Aeropress,
    description:
      "Ligera, rápida y versátil: prepara un café limpio y balanceado donde quieras.",
  },
];

export function ShopSection() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <section id="shop" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Herramientas para el ritual del café
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Una cuidada selección de utensilios y accesorios de{" "}
            <span className="font-semibold text-foreground">The Coffee Spot</span>{" "}
            para disfrutar el proceso tanto como el sabor.
          </p>
        </div>

        {/* Grid de productos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {shopItems.map((item) => (
            <Card
              key={item.id}
              className="group border border-border/40 rounded-3xl bg-card overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Imagen perfectamente integrada */}
              <div className="relative w-full h-80">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Botón de favorito */}
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-all shadow-sm"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      favorites.includes(item.id)
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>

                {/* Overlay al hover */}
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="lg"
                    className="rounded-full bg-white text-black hover:bg-white/90 shadow-md"
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Añadir al carrito
                  </Button>
                </div>
              </div>

              {/* Contenido */}
              <CardContent className="p-6 flex flex-col gap-3">
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground mt-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-medium text-primary">
                    {item.price}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
