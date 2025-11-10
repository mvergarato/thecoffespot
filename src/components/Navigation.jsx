import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, User, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export function Navigation({ cartRef }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    subtotal,
    drawerOpen,
    isVisible,
    openDrawer,
    closeDrawer,
    hideDrawer,
  } = useCart();

  const navLinks = [
    { label: "Origen", href: "#origin" },
    { label: "Productos", href: "#products" },
    { label: "Tienda", href: "#shop" },
    { label: "Suscripción", href: "#subscription" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalQty = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-900/50 border-b border-border transition-colors duration-300 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#"
              className="font-serif text-3xl md:text-4xl font-bold transition-colors duration-500"
              style={{ color: scrolled ? "var(--foreground)" : "#ffffff" }}
            >
              The Coffee Spot
            </a>

            {/* Navegación escritorio */}
            <div className="hidden md:flex items-center gap-8 mx-auto">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-lg font-medium text-white transition-colors duration-300 hover:text-primary-foreground"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Iconos (perfil + carrito) */}
            <div className="hidden md:flex items-center gap-4 relative">
              {/* Botón de perfil */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/profile")}
              >
                <User className="h-5 w-5 text-white" />
              </Button>

              {/* Carrito */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={openDrawer}
                  ref={cartRef}
                >
                  <ShoppingBag className="h-5 w-5 text-white" />
                </Button>

                <AnimatePresence>
                  {totalQty > 0 && (
                    <motion.span
                      key={totalQty}
                      initial={{ scale: 0 }}
                      animate={{
                        scale: [0, 1.5, 1.2, 1.5, 1.2, 1],
                        rotate: [0, -10, 10, -10, 10, 0],
                      }}
                      exit={{ scale: 0 }}
                      transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 500,
                        damping: 15,
                      }}
                      className="absolute -top-2 -right-2 bg-primary text-white text-xs md:text-sm font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg"
                    >
                      {totalQty}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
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

        {/* Menú móvil desplegable */}
        {isOpen && (
          <div className="md:hidden bg-stone-400/90 border-t border-border transition-colors duration-300 backdrop-blur-sm">
            <div className="px-4 py-4 space-y-3 flex flex-col items-center">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="block text-lg font-medium text-white w-full text-center py-2 rounded-md hover:bg-stone-700/50 transition-colors duration-200"
                >
                  {label}
                </a>
              ))}

              {/* Enlace al perfil (móvil) */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/profile");
                }}
                className="block text-lg font-medium text-white w-full text-center py-2 rounded-md hover:bg-stone-700/50 transition-colors duration-200"
              >
                Perfil
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* DRAWER DEL CARRITO */}
      {isVisible && (
        <div className="fixed inset-0 z-100 flex">
          {/* Fondo oscuro */}
          <div
            className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
              drawerOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            onClick={closeDrawer}
          />

          {/* Panel lateral */}
          <div
            className={`ml-auto w-96 bg-white h-full shadow-2xl flex flex-col relative transform transition-transform duration-300 ease-in-out ${
              drawerOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                Tu carrito
              </h2>
            </div>

            <div className="flex flex-col grow overflow-y-auto p-6 gap-4">
              {cartItems.length === 0 ? (
                <p className="text-muted-foreground text-center mt-6">
                  Tu carrito está vacío.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-border/50 pb-2"
                  >
                    <div className="flex flex-col gap-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.price.toFixed(2)}€
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => decreaseQty(item.id)}
                        className="cart-btn"
                        disabled={item.qty <= 1}
                      >
                        <Minus className="h-4 w-4 stroke-2 text-white" />
                      </Button>
                      <span className="px-2">{item.qty}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => increaseQty(item.id)}
                        className="cart-btn"
                      >
                        <Plus className="h-4 w-4 stroke-2 text-white" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="cart-btn"
                      >
                        <Trash2 className="h-4 w-4 stroke-2 text-white" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-border flex flex-col gap-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Subtotal</span>
                  <span>{subtotal.toFixed(2)}€</span>
                </div>
                <Button
                  className="w-full rounded-full bg-primary text-white hover:bg-primary/90"
                  onClick={() => navigate("/checkout")}
                >
                  Ir al pago
                </Button>
                <Button
                  variant="outline"
                  className="w-full rounded-full border-primary text-primary hover:bg-primary/10"
                  onClick={hideDrawer}
                >
                  Seguir comprando
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
