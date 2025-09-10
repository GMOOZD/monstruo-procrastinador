// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const { login, userAvatar } = useAuthContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() !== "") {
      login(username); // Guarda { nombre, avatar } en contexto
      navigate("/profile");
    }
  };

  // Determinar qué avatar mostrar
  const avatarSrc =
    userAvatar === "niña" ? "/boton_niña.svg" : "/boton_niño.svg";

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        {/* Icono dinámico */}
        <img src={avatarSrc} alt={`icono ${userAvatar}`} style={styles.icon} />

        {/* Campo Nombre */}
        <label htmlFor="username" style={styles.label}>
          Nombre:
        </label>
        <input
          id="username"
          style={styles.input}
          type="text"
          placeholder="Escribe tu nombre"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Botón en la esquina inferior derecha */}
        <div style={styles.buttonWrapper}>
          <button
            type="submit"
            disabled={!username.trim()}
            style={{ border: "none", background: "transparent" }}
          >
            <img
              src={
                username.trim()
                  ? "/boton_siguiente.svg"
                  : "/boton_seguir.svg"
              }
              alt="botón seguir"
              style={{
                ...styles.button,
                transform: username.trim() ? "scale(1.05)" : "none",
              }}
            />
          </button>
        </div>
      </form>
    </div>
  );
}

/* === Estilos en el mismo archivo === */
const styles = {
  container: {
    fontFamily: "'Comic Neue', cursive",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "url('/background.png') no-repeat center center / cover",
    padding: "1rem",
  },
  form: {
    position: "relative",
    backgroundColor: "#ffffff",
    borderRadius: "25px",
    padding: "2rem",
    width: "100%",
    maxWidth: "650px",
    minHeight: "400px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: "140px",
    height: "140px",
    marginBottom: "1.5rem",
  },
  label: {
    display: "block",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "0.5rem",
  },
  input: {
    backgroundColor: "#ffe680",
    border: "none",
    borderRadius: "10px",
    padding: "0.8rem 1rem",
    width: "60%",
    fontSize: "1.1rem",
    textAlign: "center",
    fontFamily: "'Comic Neue', cursive",
    outline: "none",
    marginBottom: "2rem",
  },
  buttonWrapper: {
    position: "absolute",
    bottom: "15px",
    right: "20px",
  },
  button: {
    width: "60px",
    height: "60px",
    cursor: "pointer",
    transition: "transform 0.2s ease",
  },
};
