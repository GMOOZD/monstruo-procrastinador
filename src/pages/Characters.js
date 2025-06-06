// src/pages/Personajes.js
import React, { useEffect, useState } from 'react';

const mockData = [
  {
    nombre: 'Rick Sánchez',
    descripcion: 'Científico loco y genio interdimensional. Le gusta el caos.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    nombre: 'Morty Smith',
    descripcion: 'Nieto inseguro pero valiente. Acompaña a Rick en sus aventuras.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
  {
    nombre: 'Summer Smith',
    descripcion: 'Hermana de Morty. Inteligente, decidida y cansada del drama familiar.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  },
];

const styles = {
  container: {
    background: 'radial-gradient(ellipse at center, #0f0f0f 0%, #050505 100%)',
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    background: 'rgba(0, 255, 204, 0.1)',
    border: '2px solid #00ffaa',
    borderRadius: '15px',
    padding: '1rem',
    boxShadow: '0 0 10px #00ffaa66',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  cardHover: {
    transform: 'scale(1.05)',
    boxShadow: '0 0 20px #00ffaa',
  },
  h2: {
    marginTop: '0.5rem',
    color: '#ffffff',
  },
  p: {
    color: '#c0fefe',
  },
  img: {
    width: '100%',
    borderRadius: '10px',
    marginBottom: '0.5rem',
  },
};

const Personajes = () => {
  const [personajes, setPersonajes] = useState([]);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setPersonajes(mockData);
    }, 500);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Personajes Multiversales</h1>
      <div style={styles.grid}>
        {personajes.map((personaje, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              ...(hoverIndex === index ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <img src={personaje.imagen} alt={personaje.nombre} style={styles.img} />
            <h2 style={styles.h2}>{personaje.nombre}</h2>
            <p style={styles.p}>{personaje.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Personajes;
