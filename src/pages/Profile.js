import { useAuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuthContext();
  return (
    <div>
      <h2>Línea de Tiempo</h2>
      <p>Bienvenido, {user?.username}!</p>
    </div>
  );
}
