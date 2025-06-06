import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleContinue = () => {
    navigate("/login");
  };

  return (
    <div style={{ ...styles.container, ...(fadeIn ? styles.fadeIn : {}) }}>
      <h1 style={styles.title}> Rick y Morty Companion App</h1>
      <p style={styles.subtitle}>
        Explora personajes, episodios y dimensiones del multiverso.
      </p>
         <p style={styles.subtitle}>
        Creators: Inés lamarca, Pablo Moreta, Guillermo Movilla
      </p>
      <button onClick={handleContinue} style={styles.button}>
        Entrar al Portal
      </button>

      <div style={styles.portal}></div>
    </div>
  );
}

// ───── Estilos y animaciones ─────
const styles = {
  container: {
    background: "radial-gradient(circle at center, #0f0f0f, #000)",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#00ffcc",
    fontFamily: "'Orbitron', sans-serif",
    padding: "2rem",
    opacity: 0,
    transition: "opacity 1.5s ease-in-out",
    position: "relative",
    overflow: "hidden",
  },
  fadeIn: {
    opacity: 1,
  },
  title: {
    fontSize: "2.5rem",
    textShadow: "0 0 10px #00ffaa, 0 0 20px #00ffaa",
    animation: "pulse 3s infinite",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#cccccc",
    marginTop: "1rem",
    maxWidth: "500px",
    textAlign: "center",
  },
  button: {
    marginTop: "2rem",
    padding: "0.8rem 2rem",
    fontSize: "1rem",
    backgroundColor: "#00ffaa",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 0 10px #00ffaa, 0 0 20px #00ffaa",
    transition: "transform 0.3s, background 0.3s",
  },
  portal: {
    position: "absolute",
    bottom: "-200px",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, #00ffaa 0%, transparent 70%)",
    borderRadius: "50%",
    filter: "blur(40px)",
    animation: "spin 20s linear infinite",
    opacity: 0.2,
  },
};

// ───── Animaciones globales (puedes poner esto en tu CSS si usas archivo externo) ─────
const styleTag = document.createElement("style");
styleTag.innerHTML = `
@keyframes pulse {
  0% { text-shadow: 0 0 10px #00ffaa; }
  50% { text-shadow: 0 0 30px #00ffaa; }
  100% { text-shadow: 0 0 10px #00ffaa; }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleTag);
