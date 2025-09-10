import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function Registro() {
  const navigate = useNavigate();
  const { setUserAvatar } = useAuthContext(); // Guardar selección en contexto

  const handleSelect = (gender) => {
    setUserAvatar(gender); // "niño" o "niña"
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Caja blanca central */}
      <div style={styles.card}>
        <h1 style={styles.title}>REGÍSTRATE</h1>
        <p style={styles.subtitle}>Elige tu personaje para iniciar la aventura</p>

        <div style={styles.buttons}>
          {/* Botón niño */}
          <button style={styles.btn} onClick={() => handleSelect("niño")}>
            <img src="/boton_niño.svg" alt="Niño" style={styles.img} />
          </button>

          {/* Botón niña */}
          <button style={styles.btn} onClick={() => handleSelect("niña")}>
            <img src="/boton_niña.svg" alt="Niña" style={styles.img} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* === Estilos === */
const styles = {
  container: {
    fontFamily: "'Comic Neue', cursive",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#cfead5 url('/background.png') no-repeat center center / cover",
    padding: "2rem",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: "25px",
    padding: "3rem 4rem",
    boxShadow: "0 6px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    maxWidth: "700px",
    width: "100%",
  },
  title: {
    fontSize: "3rem",
    color: "#EFD552", // amarillo
    fontWeight: "900",
    marginBottom: "1rem",
    fontFamily: "'ARCO', sans-serif",
  },
  subtitle: {
    fontSize: "1.3rem",
    color: "#286024",
    marginBottom: "2.5rem",
    fontFamily: "'LettersForLearners', cursive",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "3rem",
  },
  btn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    transition: "transform 0.2s ease",
  },
  img: {
    width: "180px",
    height: "auto",
    transition: "transform 0.2s ease",
  },
};
