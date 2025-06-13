// src/components/PrivateRoute.js
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { user, loading } = useAuthContext();

  // Esperamos a que termine de cargar el estado de autenticación
  if (loading) return null;

  // Si no hay usuario, redirigimos
  return user ? children : <Navigate to="/login" replace />;
}
