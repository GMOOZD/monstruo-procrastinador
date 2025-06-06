import React, { useEffect, useState } from 'react';

const styles = {
  container: {
    fontFamily: "'Orbitron', sans-serif",
    color: '#00ffcc',
    minHeight: '100vh',
    padding: '2rem',
    textAlign: 'center',
  },
  title: {
    textShadow: '0 0 5px #00ffcc, 0 0 10px #00ffaa',
    marginBottom: '2rem',
  },
  select: {
    padding: '0.5rem',
    borderRadius: '5px',
    fontSize: '1rem',
    marginBottom: '2rem',
    background: '#0a0a0a',
    color: '#00ffcc',
    border: '1px solid #00ffaa',
  },
  temporadaBox: {
    background: 'rgba(0, 255, 204, 0.1)',
    border: '2px solid #00ffaa',
    borderRadius: '15px',
    padding: '1rem',
    boxShadow: '0 0 10px #00ffaa66',
    marginBottom: '2rem',
    maxWidth: '1000px',
    marginInline: 'auto',
  },
  episodio: {
    border: '1px solid #00ffaa',
    borderRadius: '10px',
    padding: '1rem',
    margin: '1rem',
    background: 'rgba(0, 255, 204, 0.05)',
    color: '#fff',
    textAlign: 'left',
  },
  button: {
    background: '#00ffaa',
    color: '#000',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    marginTop: '0.5rem',
    cursor: 'pointer',
    fontFamily: "'Orbitron', sans-serif",
  },
  carritoBox: {
    background: 'rgba(17, 17, 17, 0.9)',
    border: '2px solid #00ffaa',
    borderRadius: '15px',
    padding: '1rem',
    margin: '2rem auto',
    maxWidth: '400px',
    color: '#00ffcc',
    boxShadow: '0 0 10px #00ffaa66',
  },
  carritoButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
};

const Episodios = () => {
  const [temporadas, setTemporadas] = useState([]);
  const [temporadaSeleccionada, setTemporadaSeleccionada] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch("https://mock.apidog.com/m1/912109-894454-default/temporadas")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => setTemporadas(data))
      .catch((err) => {
        console.error("Error al cargar temporadas:", err);
        setError("Error al cargar temporadas. Por favor, verifica tu conexión o la configuración del proxy.");
      });
  }, []);

  const handleSelect = (e) => {
    const num = Number(e.target.value);
    const temp = temporadas.find((t) => Number(t.season_number) === num);
    setTemporadaSeleccionada(temp || null);
  };

  const agregarAlCarrito = (ep, temporada) => {
    setCarrito([...carrito, { ...ep, temporada: temporada.season_number }]);
  };

  const guardarCarrito = () => {
    localStorage.setItem("carrito_rickmorty", JSON.stringify(carrito));
    alert("¡Carrito guardado!");
  };

  const vaciarCarrito = () => {
    if (window.confirm("¿Vaciar el carrito?")) setCarrito([]);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Episodios Interdimensionales</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {temporadas.length > 0 && (
        <select onChange={handleSelect} style={styles.select} defaultValue="">
          <option disabled value="">-- Selecciona una temporada --</option>
          {temporadas.map((t) => (
            <option key={t.season_number} value={t.season_number}>
              Temporada {t.season_number}
            </option>
          ))}
        </select>
      )}

      {carrito.length > 0 && (
        <div style={styles.carritoBox}>
          <h3>Carrito</h3>
          <ul>
            {carrito.map((ep, i) => (
              <li key={i}>
                {ep.name || `Episodio ${ep.episode_number}`} (T{ep.temporada})
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${carrito.reduce((s, ep) => s + (Number(ep.price) || 0), 0)}</p>
          <div style={styles.carritoButtons}>
            <button style={styles.button} onClick={guardarCarrito}>Guardar</button>
            <button style={{ ...styles.button, background: '#ff0033', color: '#fff' }} onClick={vaciarCarrito}>Vaciar</button>
          </div>
        </div>
      )}

      {temporadaSeleccionada && (
        <div style={styles.temporadaBox}>
          <h2 style={{ color: '#ffffff' }}>
            Temporada {temporadaSeleccionada.season_number}: {temporadaSeleccionada.name}
          </h2>
          {Array.isArray(temporadaSeleccionada.episodes) && (
            <div>
              {temporadaSeleccionada.episodes.map((ep, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.episodio,
                    ...(hoverIndex === i ? { background: 'rgba(0,255,204,0.15)' } : {}),
                  }}
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <h3>{ep.name || `Episodio ${ep.episode_number}`}</h3>
                  <p><strong>Precio:</strong> ${ep.price}</p>
                  <p><strong>Descripción:</strong> {ep.overview || 'Sin descripción.'}</p>
                  {ep.price && (
                    <button style={styles.button} onClick={() => agregarAlCarrito(ep, temporadaSeleccionada)}>
                      Comprar
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Episodios;