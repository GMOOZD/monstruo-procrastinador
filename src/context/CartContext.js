import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito_rickmorty");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito_rickmorty", JSON.stringify(carrito));
  }, [carrito]);

  const limpiarCarrito = () => setCarrito([]);

  return (
    <CartContext.Provider value={{ carrito, setCarrito, limpiarCarrito }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
