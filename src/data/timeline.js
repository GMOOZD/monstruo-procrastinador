import { useAuthContext } from "../context/AuthContext";
import timelineData from "../data/timeline";

const styles = {
  container: {
    fontFamily: "'ubik', sans-serif",
    minHeight: '100vh',
    background: 'linear-gradient(to bottom, #000022, #001122)',
    color: '#fff',
    padding: '2rem',
  },
  header: {
    textAlign: 'center',
    color: '#00ffaa',
    textShadow: '0 0 5px #00ffaa, 0 0 10px #00ccff',
    marginBottom: '2rem',
  },
  event: {
    backgroundColor: 'rgba(0, 255, 204, 0.05)',
    borderLeft: '4px solid #00ffaa',
    marginBottom: '2rem',
    padding: '1rem 1.5rem',
    borderRadius: '10px',
    boxShadow: '0 0 10px #00ffaa33',
    transition: 'transform 0.2s',
  },
  image: {
    width: '80px',
    borderRadius: '10px',
    marginBottom: '0.5rem',
  },
  title: {
    color: '#00ffcc',
    fontSize: '1.3rem',
    margin: '0.5rem 0',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#ccc',
  },
};

export default function Profile() {
  const { user } = useAuthContext();

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Línea de Tiempo Multiversal</h2>
      <p style={{ textAlign: 'center' }}>Bienvenido, <strong>{user?.username}</strong> 🌀</p>

      {timelineData.map((evento) => (
        <div key={evento.id} style={styles.event}>
          <img src={evento.imagen} alt={evento.titulo} style={styles.image} />
          <h3 style={styles.title}>{evento.titulo}</h3>
          <p style={styles.subtitle}>{evento.fecha} — {evento.episodio}</p>
          <p>{evento.descripcion}</p>
        </div>
      ))}
    </div>
  );
}
