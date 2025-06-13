// src/pages/Games.js
import React, { useState } from 'react';

const games = [
  {
    title: "Elastic Man",
    url: "https://gamaverse.com/elastic-man-game/",
    description: "Estira la cara de Morty de forma infinita.",
    imagen: '/010.png',
  },
  {
    title: "Rick and Morty: RAM Old School",
    url: "https://judgeking.itch.io/ram-old-school",
    description: "Una aventura retro estilo arcade con Rick y Morty.",
    imagen: '/020.png',
  },
  {
    title: "Pickle Rick",
    url: "https://gamaverse.com/rick-and-morty-pickle-rick-game/",
    description: "Ayuda a Pickle Rick a escapar del laboratorio.",
    imagen: '/030.png',
  },
  {
    title: "Pocket Mortys",
    url: "https://play.google.com/store/apps/details?id=com.turner.pocketmorties&hl=es_419",
    description: "Atrapa y entrena Mortys como si fuera Pokémon.",
    imagen: '/040.png',
  },
  {
    title: "Rick and Morty Adventure Time",
    url: "https://7juegos.es/juegos/13558-rick-and-morty-adventure-time.html",
    description: "Explora una divertida aventura con Rick y Morty en un crossover único.",
    imagen: '/050.png',
  },
  {
    title: "Rick and Morty en FreeGamesBoom",
    url: "https://freegamesboom.com/es/games/rick-and-morty/",
    description: "Colección de minijuegos inspirados en Rick y Morty.",
    imagen: '/060.png',
  },
  {
    title: "Rick and Morty para PlayStation",
    url: "https://store.playstation.com/es-mx/concept/229849",
    description: "Juegos de Rick and Morty disponibles en la tienda PlayStation.",
    imagen: '/070.png',
  },
  {
    title: "Rick and Morty Quiz (Android)",
    url: "https://play.google.com/store/apps/details?id=com.suetamsoft.QuizRickAndMorty&hl=es",
    description: "Pon a prueba tu conocimiento sobre Rick y Morty con este quiz.",
    imagen: '/080.png',
  },
  {
    title: "Munchkin Rick and Morty (Juego de mesa)",
    url: "https://elgeniodelalampara.com/producto/juego-mesa-munchkin-rick-and-morty/",
    description: "Versión especial del juego de mesa Munchkin al estilo Rick y Morty.",
    imagen: '/090.png',
  }
];

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  title: {
    color: "#00ffaa",
    textShadow: "0 0 5px #00ffaa",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    columnGap: "2rem",
    rowGap: "4rem",
    marginTop: "2rem",
  },
  card: {
    background: "#080339",
    color: "#00ffcc",
    textDecoration: "none",
    padding: "1rem",
    borderRadius: "12px",
    boxShadow: "0 0 10px #00ffaa88",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
    height: "100%",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 0 20px #00ffaa",
  },
  img: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "1rem",
  },
  h3: {
    margin: "0.5rem 0",
  },
  p: {
    fontSize: "0.9rem",
    margin: 0,
    textAlign: "center",
  }
};

export default function Games() {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎮 Juegos Rick and Morty</h1>
      <div style={styles.grid}>
        {games.map((game, idx) => (
          <a
            key={idx}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              ...styles.card,
              ...(hoverIndex === idx ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverIndex(idx)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <img src={game.imagen} alt={game.title} style={styles.img} />
            <h3 style={styles.h3}>{game.title}</h3>
            <p style={styles.p}>{game.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
