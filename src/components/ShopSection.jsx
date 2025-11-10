// src/components/ShopSection.jsx
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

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
    price: 45.0,
    image: PourOver,
    description:
      "Todo lo necesario para un vertido preciso y un café con cuerpo y aroma impecable.",
  },
  {
    id: 2,
    name: "Prensa Francesa",
    category: "Equipamiento",
    price: 38.0,
    image: Prensa,
    description:
      "Diseño de vidrio templado y acero inoxidable para una infusión rica y profunda.",
  },
  {
    id: 3,
    name: "Set de Tazas de Cerámica",
    category: "Accesorios",
    price: 32.0,
    image: Tazas,
    description:
      "Hechas a mano, perfectas para realzar el aroma y mantener la temperatura ideal.",
  },
  {
    id: 4,
    name: "Molino de Café Manual",
    category: "Equipamiento",
    price: 89.0,
    image: Molino,
    description:
      "Muelas de acero y ajuste preciso para obtener una molienda uniforme y consistente.",
  },
  {
    id: 5,
    name: "Taza Térmica para Viaje",
    category: "Accesorios",
    price: 28.0,
    image: Termica,
    description:
      "Diseñada para acompañarte, conserva el calor sin alterar el sabor de tu café.",
  },
  {
    id: 6,
    name: "Aeropress",
    category: "Equipamiento",
    price: 35.0,
    image: Aeropress,
    description:
      "Ligera, rápida y versátil: prepara un café limpio y balanceado donde quieras.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function ShopSection() {
  const { addToCart, openDrawer } = useCart();

  const handleAddToCart = (item) => {
    addToCart({ ...item, qty: 1 });
    openDrawer();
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

        {/* Grid animado */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {shopItems.map((item) => (
            <motion.div key={item.id} variants={cardVariants}>
              <Card className="group border border-border/40 rounded-3xl bg-card overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                {/* Imagen */}
                <div className="relative w-full h-80">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Overlay carrito */}
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      size="lg"
                      className="rounded-full bg-white text-black hover:bg-white/90 shadow-md"
                      onClick={() => handleAddToCart(item)}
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
                      {item.price.toFixed(2)}€
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
