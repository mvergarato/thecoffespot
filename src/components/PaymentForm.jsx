// src/components/PaymentForm.jsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, CreditCard } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function PaymentForm({ onBack }) {
  const { cartItems, subtotal } = useCart();

  return (
    <motion.div
      className="min-h-screen flex justify-center items-center bg-stone-100 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-5xl shadow-2xl rounded-2xl bg-white p-8">
        <CardContent className="grid md:grid-cols-2 gap-10">
          {/* FORMULARIO IZQUIERDO */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-2">Datos de envío</h2>

            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Nombre" className="input" />
              <input type="text" placeholder="Apellidos" className="input" />
              <input
                type="email"
                placeholder="Correo electrónico"
                className="input col-span-2"
              />
              <input
                type="text"
                placeholder="Dirección"
                className="input col-span-2"
              />
              <input type="text" placeholder="Ciudad" className="input" />
              <input type="text" placeholder="Código postal" className="input" />
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-2">Método de pago</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Número de tarjeta"
                className="input col-span-2"
              />
              <input type="text" placeholder="MM/AA" className="input" />
              <input type="text" placeholder="CVC" className="input" />
              <input
                type="text"
                placeholder="Titular de la tarjeta"
                className="input col-span-2"
              />
            </div>

            <div className="flex gap-4 mt-6">
              <Button
                variant="outline"
                onClick={onBack}
                className="w-1/2 rounded-full border-primary text-primary hover:bg-primary/10"
              >
                Volver al carrito
              </Button>
              <Button
                className="w-1/2 rounded-full bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2"
                onClick={() => alert('Pago simulado completado 🎉')}
              >
                <CreditCard className="w-5 h-5" />
                Pagar ahora
              </Button>
            </div>
          </div>

          {/* RESUMEN DERECHA */}
          <div className="bg-stone-50 rounded-2xl p-6 shadow-inner">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Resumen del pedido
            </h3>

            {cartItems.length === 0 ? (
              <p className="text-muted-foreground">Tu carrito está vacío.</p>
            ) : (
              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm border-b border-border/30 pb-2"
                  >
                    <span>{item.name} x{item.qty}</span>
                    <span>{(item.price * item.qty).toFixed(2)}€</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between text-lg font-semibold">
              <span>Subtotal:</span>
              <span>{subtotal.toFixed(2)}€</span>
            </div>
            <div className="flex justify-between text-muted-foreground mt-1">
              <span>Envío:</span>
              <span>Gratis</span>
            </div>
            <div className="flex justify-between text-xl font-bold mt-3 border-t border-border pt-3">
              <span>Total:</span>
              <span>{subtotal.toFixed(2)}€</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Estilo base para los inputs
export const input = `
  w-full rounded-xl border border-gray-300 px-4 py-2
  focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
  transition-all duration-200
`;
