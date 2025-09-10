import { useState } from "react";
import { CartContext } from "./CartContext.jsx";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ✅ Add or increase product in cart
  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [...prev, { ...product, qty }];
    });
  }

  // ✅ Update quantity directly
  function updateQty(id, qty) {
    if (qty <= 0) {
      return removeFromCart(id);
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty } : item
      )
    );
  }

  // ✅ Remove from cart
  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  // ✅ Clear everything
  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
