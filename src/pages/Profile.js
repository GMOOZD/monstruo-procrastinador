import { useAuthContext } from "../context/AuthContext";
import { useState } from "react";

// Datos de la línea de tiempo (Temporadas 1, 2 y 3)
const timelineData = [
  {
    id: 1,
    fecha: "2013-12-02",
    titulo: "Rick regresa a casa",
    descripcion: "Rick vuelve a la casa de su hija Beth después de 20 años.",
    episodio: "Temporada 1, Episodio 1",
    imagen: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
  },
  {
    id: 2,
    fecha: "2013-12-09",
    titulo: "Perro entrenado",
    descripcion: "Jerry pide ayuda a Rick para entrenar al perro de la familia con resultados impredecibles.",
    episodio: "Temporada 1, Episodio 2",
    imagen: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
  },
  {
    id: 3,
    fecha: "2015-07-26",
    titulo: "Fractura temporal",
    descripcion: "Rick provoca una fractura temporal que obliga a la familia a lidiar con versiones alternativas simultáneas.",
    episodio: "Temporada 2, Episodio 1",
    imagen: "https://rickandmortyapi.com/api/character/avatar/3.jpeg",
  },
  {
    id: 4,
    fecha: "2015-08-16",
    titulo: "Recuerdos falsos",
    descripcion: "Microbios animales llenan la casa de personajes falsos con recuerdos implantados.",
    episodio: "Temporada 2, Episodio 4",
    imagen: "https://rickandmortyapi.com/api/character/avatar/4.jpeg",
  },
  {
    id: 5,
    fecha: "2017-04-01",
    titulo: "La redención de Rick",
    descripcion: "Rick escapa de la Federación Galáctica usando complejas manipulaciones mentales y cósmicas.",
    episodio: "Temporada 3, Episodio 1",
    imagen: "https://rickandmortyapi.com/api/character/avatar/5.jpeg",
  },
  {
    id: 6,
    fecha: "2017-08-06",
    titulo: "Rick Pepinillo",
    descripcion: "Rick se convierte en pepinillo para evadir la terapia familiar; termina en una épica batalla de acción.",
    episodio: "Temporada 3, Episodio 3",
    imagen: "https://rickandmortyapi.com/api/character/avatar/6.jpeg",
  },
];

const styles = {
  container: {
    fontFamily: "'ubik', sans-serif",
    minHeight: '100vh',
    color: 'rgb(85, 85, 85)',
    padding: '3rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    color: 'rgb(0, 204, 255)',
    textShadow: '0 0 5px #00ffaa, 0 0 10px #00ccff',
    marginBottom: '2rem',
  },
  filtroContainer: {
    margin: '2rem 0',
    textAlign: 'center',
  },
  input: {
    padding: '0.5rem',
    marginRight: '1rem',
    borderRadius: '8px',
    border: '1px solid #00ffaa',
    backgroundColor: '#001122',
    color: '#fff',
  },
  select: {
    padding: '0.5rem',
    borderRadius: '8px',
    backgroundColor: '#001122',
    color: '#fff',
    border: '1px solid #00ffaa',
  },
  eventosGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  event: {
    backgroundColor: 'rgba(0, 255, 204, 0.1)',
    border: '2px solid #00ffaa',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 0 10px #00ffaa33',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  eventHover: {
    transform: 'scale(1.05)',
    boxShadow: '0 0 25px #00ffaa, 0 0 40px #00ffaa',
  },
  image: {
    width: '80px',
    height: '80px',
    borderRadius: '10px',
    marginBottom: '0.5rem',
    objectFit: 'cover',
  },
  title: {
    color: '#00ffcc',
    fontSize: '1.3rem',
    margin: '0.5rem 0',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#3ABEFF',
  },
};

export default function Profile() {
  const { user } = useAuthContext();
  const [busqueda, setBusqueda] = useState("");
  const [temporadaSeleccionada, setTemporadaSeleccionada] = useState("");
  const [hoverIndex, setHoverIndex] = useState(null);

  const eventosFiltrados = timelineData.filter((evento) => {
    const coincideTexto =
      evento.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      evento.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    const coincideTemporada =
      !temporadaSeleccionada || evento.episodio.includes(temporadaSeleccionada);

    return coincideTexto && coincideTemporada;
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Línea de Tiempo Multiversal</h2>
      <p style={{ textAlign: 'center' }}>
        Bienvenido <strong>{user?.username}</strong>
      </p>

      <div style={styles.filtroContainer}>
        <input
          type="text"
          placeholder="Buscar por título o descripción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={styles.input}
        />
        <select
          value={temporadaSeleccionada}
          onChange={(e) => setTemporadaSeleccionada(e.target.value)}
          style={styles.select}
        >
          <option value="">Todas las temporadas</option>
          <option value="Temporada 1">Temporada 1</option>
          <option value="Temporada 2">Temporada 2</option>
          <option value="Temporada 3">Temporada 3</option>
        </select>
      </div>

      {eventosFiltrados.length > 0 ? (
        <div style={styles.eventosGrid}>
          {eventosFiltrados.map((evento, index) => (
            <div
              key={evento.id}
              style={{
                ...styles.event,
                ...(hoverIndex === index ? styles.eventHover : {}),
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <img src={evento.imagen} alt={evento.titulo} style={styles.image} />
              <h3 style={styles.title}>{evento.titulo}</h3>
              <p style={styles.subtitle}>{evento.fecha} — {evento.episodio}</p>
              <p>{evento.descripcion}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>No se encontraron eventos.</p>
      )}
    </div>
  );
}
