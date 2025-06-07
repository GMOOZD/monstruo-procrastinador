import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const styles = {
  container: {
    fontFamily: "'ubik', sans-serif",
    color: '#ffffff',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(to bottom, #000022, #001122)',
    textAlign: 'center',
    padding: '2rem',
  },
  form: {
    backgroundColor: 'rgba(0, 255, 204, 0.1)',
    border: '2px solid #00ffaa',
    borderRadius: '15px',
    padding: '2rem',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 0 20px #00ffaa66',
  },
  title: {
    color: '#00ffaa',
    fontSize: '1.8rem',
    marginBottom: '1.5rem',
    textShadow: '0 0 5px #00ffaa, 0 0 10px #00ccff',
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #00ffaa',
    backgroundColor: '#001122',
    color: '#ffffff',
    fontSize: '1rem',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#00ffaa',
    color: '#000',
    fontWeight: 'bold',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  buttonHover: {
    backgroundColor: '#00ffcc',
    boxShadow: '0 0 15px #00ffaa',
  },
};

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
    navigate("/profile");
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Inicia Sesión</h2>
        <input
          style={styles.input}
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          style={{
            ...styles.button,
            ...(hover ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
