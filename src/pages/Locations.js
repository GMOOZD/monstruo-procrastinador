// src/pages/Videos.js
import React, { useState } from "react";

// ───── 1. Lista de videos con ID legible ─────
const allVideos = [
  { id: "video1", youtubeId: "y0W2fa7v8XI", titulo: "Pickle Rick", descripcion: "¡Soy un pepinillo!" },
  { id: "video2", youtubeId: "8L8QuQvpA5U", titulo: "Wubba Lubba Dub-Dub", descripcion: "La frase mítica de Rick." },
  { id: "video3", youtubeId: "BBU5ggL6dY8", titulo: "Ants in My Eyes Johnson", descripcion: "Interdimensional Cable." },
  { id: "video4", youtubeId: "Uo5ME4aFUWA", titulo: "Show Me What You Got", descripcion: "¡Get Schwifty!" },
  { id: "video5", youtubeId: "Vq3iJAgpYIA", titulo: "Evil Morty Theme", descripcion: "La gran revelación." },
  { id: "video6", youtubeId: "kKBxkGL9rdc", titulo: "Cronenberg World", descripcion: "Dimensión Y rick B." },
  { id: "video7", youtubeId: "3w1FiS8nZ7Y", titulo: "Mr Meeseeks", descripcion: "¡Existo para servirte!" },
  { id: "video8", youtubeId: "3DFw51ryhKI", titulo: "Tiny Rick Song", descripcion: "Let Me Out, Tiny Rick!" },
  { id: "video9", youtubeId: "1-7ABIM2qjU", titulo: "The Cat Misterioso", descripcion: "¿Por qué puede hablar?" },
  { id: "video10", youtubeId: "fBK2TycIgBA", titulo: "Morty Mind Blowers", descripcion: "Recuerdos borrados." },
  { id: "video11", youtubeId: "dtSyEzr8b7w", titulo: "Gazorpazorpfield", descripcion: "Otra parodia interdimensional." },
  { id: "video12", youtubeId: "1wZdQfcvRCA", titulo: "Mr Poopybutthole", descripcion: "¡Ooo-wee!" },
  { id: "video13", youtubeId: "Ko3ZDoq3Bs0", titulo: "Butter Robot", descripcion: "¿Cuál es mi propósito?" },
  { id: "video14", youtubeId: "RwCLi9xYVK4", titulo: "Snake Jazz", descripcion: "Jazz serpentino." },
  { id: "video15", youtubeId: "1hpg7nYZyRo", titulo: "Vat of Acid Plan", descripcion: "El plan de ácido." },
  { id: "video16", youtubeId: "ekVMFzYtmd8", titulo: "Unity y Rick", descripcion: "Relación tóxica con Unity." },
  { id: "video17", youtubeId: "EbtCByyqXxA", titulo: "Toxic Rick", descripcion: "Separación de toxinas." },
  { id: "video18", youtubeId: "3mJ_-hL6nVA", titulo: "Tammy Traiciona", descripcion: "Boda de Birdperson." },
  { id: "video19", youtubeId: "k0J7p4694Eo", titulo: "Parásitos", descripcion: "Recuerdos falsos." },
  { id: "video20", youtubeId: "V9J2FgE5K0Y", titulo: "Noob Noob", descripcion: "Héroe olvidado." },
  { id: "video21", youtubeId: "w8Cbn0iN4W4", titulo: "Worldender", descripcion: "Vindicators pierden." },
  { id: "video22", youtubeId: "dVQWOMZEwKw", titulo: "Gromflomitas", descripcion: "Ataque al Consejo." },
  { id: "video23", youtubeId: "4nWJreZBY2M", titulo: "C-137 Historia", descripcion: "Pasado trágico de Rick." },
  { id: "video24", youtubeId: "TQ-7aV5uHzI", titulo: "Birdperson Renace", descripcion: "Fénix Person." },
  { id: "video25", youtubeId: "3yKy974JdEc", titulo: "Auto protector", descripcion: "Protege a Summer." },
  { id: "video26", youtubeId: "NW-0abu7dt8", titulo: "Story Train", descripcion: "Tren de la narrativa." },
  { id: "video27", youtubeId: "l-4Xs3Eme5Q", titulo: "Vat of Acid Real", descripcion: "Morty cae en el ácido." },
  { id: "video28", youtubeId: "5qF8sN0hORI", titulo: "Die Hard Summer", descripcion: "Estilo Nakatomi Plaza." },
  { id: "video29", youtubeId: "jov9D_T1fgE", titulo: "Rick Prime", descripcion: "Revelación del villano." },
  { id: "video30", youtubeId: "2qzQ0T-RKf8", titulo: "Montaje de Portales", descripcion: "Saltos entre realidades." },
];

// ───── 2. Estilos ─────
const styles = {
  container: {
    background: "radial-gradient(ellipse at center, #0f0f0f 0%, #050505 100%)",
    fontFamily: "'Orbitron', sans-serif",
    color: "#00ffcc",
    minHeight: "100vh",
    padding: "2rem",
    textAlign: "center",
  },
  title: {
    textShadow: "0 0 5px #00ffcc, 0 0 10px #00ffaa",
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
    background: "rgba(0, 255, 204, 0.08)",
    border: "2px solid #00ffaa",
    borderRadius: "15px",
    padding: "1rem",
    boxShadow: "0 0 10px #00ffaa66",
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  cardHover: { transform: "scale(1.05)", boxShadow: "0 0 20px #00ffaa" },
  iframe: {
    width: "100%",
    aspectRatio: "16/9",
    border: "none",
    borderRadius: "10px",
    marginBottom: "0.5rem",
  },
  h2: { margin: "0.5rem 0", color: "#ffffff" },
  p: { color: "#c0fefe", fontSize: "0.9rem" },
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "2rem",
  },
  pageBtn: {
    background: "transparent",
    border: "2px solid #00ffaa",
    color: "#00ffcc",
    borderRadius: "8px",
    padding: "0.4rem 1rem",
    cursor: "pointer",
    fontFamily: "'Orbitron', sans-serif",
    fontSize: "1rem",
    transition: "background 0.3s, color 0.3s",
  },
  pageBtnActive: {
    background: "#00ffaa",
    color: "#000",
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
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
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
