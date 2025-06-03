import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/login");
  };

  return (
    <div>
      <h1>Bienvenido a la Rick y Morty Companion App</h1>
      <p>Explora personajes, episodios y ubicaciones del universo Rick y Morty.</p>
      <button onClick={handleContinue}>Continuar</button>
    </div>
  );
}
