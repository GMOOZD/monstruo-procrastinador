// src/pages/Personajes.js
import React, { useEffect, useState } from 'react';

// You can use mockData or fetch from an API as needed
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
  // Add more characters here if you want
  {
    nombre: 'Beth Smith',
    descripcion: 'Hija de Rick, veterinaria y madre de Morty y Summer. A menudo en crisis existencial.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  },
  {
    nombre: 'Jerry Smith',
    descripcion: 'Padre de Morty y Summer. Inseguro, desempleado y propenso a las desventuras.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
  },
  {
    nombre: 'Birdperson',
    descripcion: 'Mejor amigo de Rick, un guerrero estoico de otra dimensión.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
  },
  {
    nombre: 'Squanchy',
    descripcion: 'Un amigo excéntrico de Rick que puede transformarse al "squanch-arse".',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/10.jpeg',
  },
  {
    nombre: 'Mr. Meeseeks',
    descripcion: 'Criaturas azules que existen para cumplir un solo propósito y luego desaparecen.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/11.jpeg',
  },
  {
    nombre: 'Jessica',
    descripcion: 'La compañera de clase de Morty y su interés amoroso, a menudo ajena a sus aventuras.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/13.jpeg',
  },
  {
    nombre: 'Tammy Gueterman',
    descripcion: 'Ex-amiga de Summer y agente de la Federación Galáctica.',
    imagen: 'https://rickandmortyapi.com/api/character/avatar/14.jpeg',
  },
];

const styles = {
  container: {
    // Removed 'background' property to make the component transparent
    fontFamily: "'Orbitron', sans-serif",
    color: '#333333', // Adjusted to a darker color for better readability on lighter backgrounds
    minHeight: '100vh',
    padding: '2rem',
    textAlign: 'center',
  },
  title: {
    textShadow: '0 0 5px #00ffcc, 0 0 10px #00ffaa',
    marginBottom: '2rem',
    color: '#0055aa', // Adjusted for better contrast
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    // Keep a subtle background for the individual cards if you want them to stand out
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
    color: '#0055aa', // Adjusted for readability on card background
  },
  p: {
    color: '#555555', // Adjusted to a darker grey for better readability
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
    // In a real application, you'd fetch data here:
    // fetch('https://rickandmortyapi.com/api/character')
    //   .then(res => res.json())
    //   .then(data => setPersonajes(data.results))
    //   .catch(err => console.error("Error fetching characters:", err));

    // Using mockData for demonstration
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
            key={index} // Using index as key is okay for static lists, but a unique ID is better for dynamic lists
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