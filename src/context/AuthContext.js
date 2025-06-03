import { createContext, useContext, useState } from "react";
import { useCart } from "./CartContext";  // Importa el contexto carrito

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const { limpiarCarrito } = useCart();  // Usamos función para limpiar carrito

  const login = (username, password) => {
    setUser({ username });
    return true;
  };

  const logout = () => {
    setUser(null);
    limpiarCarrito();  // Limpia el carrito al cerrar sesión
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
