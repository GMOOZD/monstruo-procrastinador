// src/pages/Videos.js
import React, { useState } from "react";

// ───── 1. Lista de videos con ID legible (YouTubeId ahora es la URL completa) ─────
const allVideos = [
  { id: "video1", youtubeId: "https://www.youtube-nocookie.com/embed/Rj_S5s6D_p8", titulo: "Pickle Rick", descripcion: "¡Soy un pepinillo!" },
  { id: "video2", youtubeId: "https://www.youtube-nocookie.com/embed/8L8QuQvpA5U", titulo: "Wubba Lubba Dub-Dub", descripcion: "La frase mítica de Rick." },
  { id: "video3", youtubeId: "https://www.youtube-nocookie.com/embed/BBU5ggL6dY8", titulo: "Ants in My Eyes Johnson", descripcion: "Interdimensional Cable." },
  { id: "video4", youtubeId: "https://www.youtube-nocookie.com/embed/Uo5ME4aFUWA", titulo: "Show Me What You Got", descripcion: "¡Get Schwifty!" },
  { id: "video5", youtubeId: "https://www.youtube-nocookie.com/embed/Vq3iJAgpYIA", titulo: "Evil Morty Theme", descripcion: "La gran revelación." },
  { id: "video6", youtubeId: "https://www.youtube-nocookie.com/embed/kKBxkGL9rdc", titulo: "Cronenberg World", descripcion: "Dimensión Y rick B." },
  { id: "video7", youtubeId: "https://www.youtube-nocookie.com/embed/3w1FiS8nZ7Y", titulo: "Mr Meeseeks", descripcion: "¡Existo para servirte!" },
  { id: "video8", youtubeId: "https://www.youtube-nocookie.com/embed/3DFw51ryhKI", titulo: "Tiny Rick Song", descripcion: "Let Me Out, Tiny Rick!" },
  { id: "video9", youtubeId: "https://www.youtube-nocookie.com/embed/1-7ABIM2qjU", titulo: "The Cat Misterioso", descripcion: "¿Por qué puede hablar?" },
  { id: "video10", youtubeId: "https://www.youtube-nocookie.com/embed/fBK2TycIgBA", titulo: "Morty Mind Blowers", descripcion: "Recuerdos borrados." },
  { id: "video11", youtubeId: "https://www.youtube-nocookie.com/embed/dtSyEzr8b7w", titulo: "Gazorpazorpfield", descripcion: "Otra parodia interdimensional." },
  { id: "video12", youtubeId: "https://www.youtube-nocookie.com/embed/1wZdQfcvRCA", titulo: "Mr Poopybutthole", descripcion: "¡Ooo-wee!" },
  { id: "video13", youtubeId: "https://www.youtube-nocookie.com/embed/Ko3ZDoq3Bs0", titulo: "Butter Robot", descripcion: "¿Cuál es mi propósito?" },
  { id: "video14", youtubeId: "https://www.youtube-nocookie.com/embed/RwCLi9xYVK4", titulo: "Snake Jazz", descripcion: "Jazz serpentino." },
  { id: "video15", youtubeId: "https://www.youtube-nocookie.com/embed/1hpg7nYZyRo", titulo: "Vat of Acid Plan", descripcion: "El plan de ácido." },
  { id: "video16", youtubeId: "https://www.youtube-nocookie.com/embed/ekVMFzYtmd8", titulo: "Unity y Rick", descripcion: "Relación tóxica con Unity." },
  { id: "video17", youtubeId: "https://www.youtube-nocookie.com/embed/EbtCByyqXxA", titulo: "Toxic Rick", descripcion: "Separación de toxinas." },
  { id: "video18", youtubeId: "https://www.youtube-nocookie.com/embed/3mJ_-hL6nVA", titulo: "Tammy Traiciona", descripcion: "Boda de Birdperson." },
  { id: "video19", youtubeId: "https://www.youtube-nocookie.com/embed/k0J7p4694Eo", titulo: "Parásitos", descripcion: "Recuerdos falsos." },
  { id: "video20", youtubeId: "https://www.youtube-nocookie.com/embed/V9J2FgE5K0Y", titulo: "Noob Noob", descripcion: "Héroe olvidado." },
  { id: "video21", youtubeId: "https://www.youtube-nocookie.com/embed/w8Cbn0iN4W4", titulo: "Worldender", descripcion: "Vindicators pierden." },
  { id: "video22", youtubeId: "https://www.youtube-nocookie.com/embed/dVQWOMZEwKw", titulo: "Gromflomitas", descripcion: "Ataque al Consejo." },
  { id: "video23", youtubeId: "https://www.youtube-nocookie.com/embed/4nWJreZBY2M", titulo: "C-137 Historia", descripcion: "Pasado trágico de Rick." },
  { id: "video24", youtubeId: "https://www.youtube-nocookie.com/embed/TQ-7aV5uHzI", titulo: "Birdperson Renace", descripcion: "Fénix Person." },
  { id: "video25", youtubeId: "https://www.youtube-nocookie.com/embed/3yKy974JdEc", titulo: "Auto protector", descripcion: "Protege a Summer." },
  { id: "video26", youtubeId: "https://www.youtube-nocookie.com/embed/NW-0abu7dt8", titulo: "Story Train", descripcion: "Tren de la narrativa." },
  { id: "video27", youtubeId: "https://www.youtube-nocookie.com/embed/l-4Xs3Eme5Q", titulo: "Vat of Acid Real", descripcion: "Morty cae en el ácido." },
  { id: "video28", youtubeId: "https://www.youtube-nocookie.com/embed/5qF8sN0hORI", titulo: "Die Hard Summer", descripcion: "Estilo Nakatomi Plaza." },
  { id: "video29", youtubeId: "https://www.youtube-nocookie.com/embed/jov9D_T1fgE", titulo: "Rick Prime", descripcion: "Revelación del villano." },
  { id: "video30", youtubeId: "https://www.youtube-nocookie.com/embed/2qzQ0T-RKf8", titulo: "Montaje de Portales", descripcion: "Saltos entre realidades." },
];

// ───── 2. Estilos ─────
const styles = {
  container: {
    // Eliminada la propiedad 'background' para que sea transparente
    fontFamily: "'Orbitron', sans-serif",
    color: "#333333", // Texto oscuro
    minHeight: "100vh",
    padding: "2rem",
    textAlign: "center",
  },
  title: {
    textShadow: "0 0 5px #00aaff, 0 0 10px #0088cc", // Un azul más claro
    color: "#0055aa", // Color de título azul oscuro
    marginBottom: "2rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    background: "rgba(0, 170, 255, 0.08)", // Fondo de tarjeta azul muy claro
    border: "2px solid #00aaff", // Borde azul
    borderRadius: "15px",
    padding: "1rem",
    boxShadow: "0 0 10px rgba(0, 170, 255, 0.4)", // Sombra azul
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  cardHover: { transform: "scale(1.05)", boxShadow: "0 0 20px rgba(0, 170, 255, 0.7)" }, // Sombra azul más intensa
  iframe: {
    width: "100%",
    aspectRatio: "16/9",
    border: "none",
    borderRadius: "10px",
    marginBottom: "0.5rem",
  },
  h2: { margin: "0.5rem 0", color: "#0055aa" }, // Títulos de video azules
  p: { color: "#555555", fontSize: "0.9rem" }, // Descripción gris oscuro
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "2rem",
  },
  pageBtn: {
    background: "transparent",
    border: "2px solid #00aaff", // Borde de botón azul
    color: "#00aaff", // Texto de botón azul
    borderRadius: "8px",
    padding: "0.4rem 1rem",
    cursor: "pointer",
    fontFamily: "'Orbitron', sans-serif",
    fontSize: "1rem",
    transition: "background 0.3s, color 0.3s",
  },
  pageBtnActive: {
    background: "#00aaff", // Fondo de botón activo azul
    color: "#ffffff", // Texto de botón activo blanco
  },
};

// ───── 3. Componente principal ─────
export default function Videos() {
  const [page, setPage] = useState(1);
  const videosPerPage = 10;
  const totalPages = Math.ceil(allVideos.length / videosPerPage);
  const start = (page - 1) * videosPerPage;
  const currentVideos = allVideos.slice(start, start + videosPerPage);
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Mejores Momentos — Rick & Morty</h1>

      <div style={styles.grid}>
        {currentVideos.map((video, idx) => (
          <div
            key={video.id}
            style={{
              ...styles.card,
              ...(hoverIndex === idx ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHoverIndex(idx)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <iframe
              style={styles.iframe}
              src={video.youtubeId}
              title={video.titulo}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <h2 style={styles.h2}>{video.titulo}</h2>
            <p style={styles.p}>{video.descripcion}</p>
          </div>
        ))}
      </div>

      <div style={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            style={{
              ...styles.pageBtn,
              ...(page === n ? styles.pageBtnActive : {}),
            }}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}