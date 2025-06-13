// src/context/CartContext.js (CORREGIDO)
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

  // --- NUEVAS FUNCIONES PARA EL CARRITO ---

  // Función para agregar un item al carrito
  const addToCart = (item) => {
    setCarrito((prevCarrito) => {
      // Buscar si el item ya existe en el carrito por su ID
      const existingItemIndex = prevCarrito.findIndex(cartItem => cartItem.id === item.id);

      if (existingItemIndex > -1) {
        // Si existe, crear un nuevo array con la cantidad actualizada
        const newCarrito = [...prevCarrito];
        newCarrito[existingItemIndex] = {
          ...newCarrito[existingItemIndex],
          // Asegúrate de que el item tenga una propiedad 'quantity' o inicialízala a 1
          quantity: (newCarrito[existingItemIndex].quantity || 1) + 1
        };
        return newCarrito;
      } else {
        // Si no existe, añadirlo con cantidad 1
        return [...prevCarrito, { ...item, quantity: 1 }];
      }
    });
  };

  // Función para remover un item del carrito por su ID
  const removeFromCart = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  // --- FIN DE LAS NUEVAS FUNCIONES ---

  const limpiarCarrito = () => setCarrito([]);

  return (
    <CartContext.Provider value={{
      carrito,
      // ELIMINAR: setCarrito, // Generalmente no se expone el setter directamente para un mayor control
      limpiarCarrito,
      addToCart,       // <--- ¡Añade esta función!
      removeFromCart   // <--- ¡Añade esta función!
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}