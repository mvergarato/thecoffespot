// src/components/ProductsSection.jsx
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

import Supremo from "../assets/Supremo.png";
import Santos from "../assets/Santos.png";
import Tarrazu from "../assets/Tarrazu.png";
import Yirgacheffe from "../assets/Yirgacheffe.png";
import Mandheling from "../assets/Mandheling.png";
import Kenia from "../assets/Kenia.png";
import Antigua from "../assets/Antigua.png";
import Monsooned from "../assets/Monsooned.png";
import Geisha from "../assets/Geisha.png";

const products = [
  { id: 6, name: "Santos Brasil", origin: "Brasil", roast: "Medio-Oscuro", intensity: "7/9", weight: "200g", notes: "Cacao, Suave, Dulce", price: 15.99, image: Santos },
  { id: 2, name: "Supremo Colombiano", origin: "Colombia", roast: "Medio", intensity: "6/9", weight: "200g", notes: "Caramelo, Nueces, Equilibrado", price: 16.99, image: Supremo },
  { id: 4, name: "Tarrazu Costa Rica", origin: "Costa Rica", roast: "Medio", intensity: "6/9", weight: "200g", notes: "Chocolate, Miel, Brillante", price: 17.99, image: Tarrazu },
  { id: 1, name: "Yirgacheffe Etiopía", origin: "Etiopía", roast: "Claro", intensity: "3/9", weight: "200g", notes: "Floral, Cítrico, Té suave", price: 18.99, image: Yirgacheffe },
  { id: 3, name: "Mandheling Sumatra", origin: "Indonesia", roast: "Oscuro", intensity: "8/9", weight: "200g", notes: "Terroso, Herbal, Cuerpo completo", price: 19.99, image: Mandheling },
  { id: 5, name: "Kenia AA", origin: "Kenia", roast: "Claro", intensity: "3/9", weight: "200g", notes: "Frutos rojos, Vino, Complejo", price: 20.99, image: Kenia },
  { id: 7, name: "Antigua Guatemala", origin: "Guatemala", roast: "Medio", intensity: "6/9", weight: "200g", notes: "Especiado, Chocolate, Equilibrado", price: 18.5, image: Antigua },
  { id: 9, name: "Monsooned Malabar India", origin: "India", roast: "Oscuro", intensity: "9/9", weight: "200g", notes: "Cuerpo intenso, Suave, Notas a nuez", price: 21.5, image: Monsooned },
  { id: 8, name: "Geisha Panamá", origin: "Panamá", roast: "Claro", intensity: "4/9", weight: "200g", notes: "Frutal, Jazmín, Floral", price: 29.99, image: Geisha },
];

const filters = ["Todos", "Claro", "Medio", "Oscuro"];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function ProductsSection({ cartRef }) {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [hoveredId, setHoveredId] = useState(null);
  const [flyItem, setFlyItem] = useState(null);

  const { addToCart, openDrawer } = useCart();

  const filteredProducts =
    activeFilter === "Todos"
      ? products
      : products.filter((p) =>
          p.roast.toLowerCase().includes(activeFilter.toLowerCase())
        );

  const handleAddToCart = (product, e) => {
    addToCart(product);
    openDrawer();

    // Animación “fly to cart”
    const rect = e.currentTarget.getBoundingClientRect();
    const cartRect = cartRef.current.getBoundingClientRect();

    setFlyItem({
      product,
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
      targetX: cartRect.left,
      targetY: cartRect.top,
    });

    setTimeout(() => setFlyItem(null), 600);
  };

  return (
    <section id="products" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Sabores que cuentan historias
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra colección de cafés selectos — cada origen refleja su identidad única, aroma y carácter excepcional.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className="rounded-full px-5"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Grid animado */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={cardVariants}>
              <Card
                className="group border border-border/50 rounded-3xl bg-card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative w-full h-80">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300 pointer-events-auto ${
                      hoveredId === product.id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Button
                      size="lg"
                      className="rounded-full bg-white text-black hover:bg-white/90 shadow-md"
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Añadir al carrito
                    </Button>
                  </div>
                </div>

                <CardContent className="p-6 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-xl font-semibold text-foreground">{product.name}</h3>
                    <span className="font-medium text-primary">{product.price.toFixed(2)}€</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{product.origin}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-muted/50">{product.roast}</span>
                    <span className="px-2 py-1 rounded-full bg-muted/30">Intensidad: {product.intensity}</span>
                    <span className="px-2 py-1 rounded-full bg-muted/20">{product.weight}</span>
                  </div>
                  <p className="text-sm text-muted-foreground italic leading-relaxed">{product.notes}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Animación “fly to cart” */}
        <AnimatePresence>
          {flyItem && (
            <motion.img
              src={flyItem.product.image}
              initial={{
                x: flyItem.x,
                y: flyItem.y,
                width: flyItem.width,
                height: flyItem.height,
                position: "fixed",
                zIndex: 50,
              }}
              animate={{
                x: flyItem.targetX,
                y: flyItem.targetY,
                width: 30,
                height: 30,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="rounded-full pointer-events-none"
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
