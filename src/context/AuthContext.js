// src/context/AuthContext.js
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Guarda { nombre, avatar }
  const [userAvatar, setUserAvatar] = useState(null); // niño/niña

  const login = (username) => {
    // Guardamos de forma consistente: { nombre, avatar }
    setUser({ nombre: username, avatar: userAvatar });
  };

  const logout = () => {
    setUser(null);
    setUserAvatar(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userAvatar,
        setUserAvatar,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
