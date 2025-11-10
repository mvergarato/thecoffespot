// src/context/CartContext.jsx
import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // ➤ Funciones del carrito
  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const addToCartAndOpenDrawer = (item) => {
    addToCart(item);
    openDrawer();
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  // ➤ Control de drawer (apertura/cierre con animación)
  const openDrawer = () => {
    setIsVisible(true);
    requestAnimationFrame(() => setDrawerOpen(true));
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    // Esperar a que termine la animación antes de ocultar completamente
    setTimeout(() => setIsVisible(false), 300);
  };

  const hideDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        addToCartAndOpenDrawer,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        subtotal,
        drawerOpen,
        isVisible,
        openDrawer,
        closeDrawer,
        hideDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
