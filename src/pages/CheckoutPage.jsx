// src/pages/CheckoutPage.jsx
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function CheckoutPage() {
  const { cartItems, subtotal, hideDrawer } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postal: "",
    country: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Tu carrito está vacío");
      navigate("/");
      return;
    }
    alert("Pago simulado completado. ¡Gracias por tu compra! 😊");
    hideDrawer();
    navigate("/"); // Volver al inicio
  };

  return (
    <div className="container py-32 fade-in">
      {/* Botón volver */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition shadow"
        >
          &larr; Volver
        </button>
      </div>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="flex flex-col md:flex-row gap-12">
        {/* FORMULARIO DE DATOS */}
        <form className="flex-1 space-y-4 card p-6 shadow-lg" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Datos del comprador</h2>

          <input
            className="input"
            type="text"
            name="name"
            placeholder="Nombre completo"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            type="text"
            name="address"
            placeholder="Dirección completa"
            value={form.address}
            onChange={handleChange}
            required
          />
          <div className="flex gap-4">
            <input
              className="input flex-1"
              type="text"
              name="city"
              placeholder="Ciudad"
              value={form.city}
              onChange={handleChange}
              required
            />
            <input
              className="input flex-1"
              type="text"
              name="postal"
              placeholder="Código postal"
              value={form.postal}
              onChange={handleChange}
              required
            />
          </div>
          <input
            className="input"
            type="text"
            name="country"
            placeholder="País"
            value={form.country}
            onChange={handleChange}
            required
          />

          <h2 className="text-2xl font-semibold mt-6 mb-4 border-b pb-2">Datos de pago</h2>

          <input
            className="input"
            type="text"
            name="cardNumber"
            placeholder="Número de tarjeta"
            value={form.cardNumber}
            onChange={handleChange}
            required
          />
          <div className="flex gap-4">
            <input
              className="input flex-1"
              type="text"
              name="expiry"
              placeholder="MM/AA"
              value={form.expiry}
              onChange={handleChange}
              required
            />
            <input
              className="input flex-1"
              type="text"
              name="cvc"
              placeholder="CVC"
              value={form.cvc}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 font-bold text-lg transition"
          >
            Pagar {subtotal.toFixed(2)}€
          </button>
        </form>

        {/* RESUMEN DEL CARRITO */}
        <div className="flex-1 card p-6 shadow-lg space-y-4">
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Resumen de tu pedido</h2>
          {cartItems.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            <ul className="space-y-2">
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span>{item.name} x{item.qty}</span>
                  <span>{(item.price * item.qty).toFixed(2)}€</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex justify-between font-bold text-lg mt-4 border-t pt-2">
            <span>Subtotal</span>
            <span>{subtotal.toFixed(2)}€</span>
          </div>
        </div>
      </div>
    </div>
  );
}
