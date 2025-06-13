// src/pages/Videos.js
import React, { useState } from "react";


 const allVideos = [
  {
    id: "video1",
    youtubeId: "https://www.youtube-nocookie.com/embed/ECU9wnvfLtQ",
    titulo: "Pickle Rick",
    descripcion: "Rick se convierte en un pepinillo para evitar una terapia familiar, desatando caos total en el laboratorio."
  },
  {
    id: "video2",
    youtubeId: "https://www.youtube-nocookie.com/embed/NR8EjXXoPsM",
    titulo: "Wubba Lubba Dub-Dub",
    descripcion: "Rick suelta su frase emblemática 'Wubba Lubba Dub-Dub', que revela un trasfondo emocional inesperado."
  },
  {
    id: "video3",
    youtubeId: "https://www.youtube-nocookie.com/embed/m1fZ7Ap6ebs",
    titulo: "Enséñame lo que tienes",
    descripcion: "Rick y Morty deben impresionar a los líderes alienígenas con un show musical y salvar el planeta."
  },
  {
    id: "video4",
    youtubeId: "https://www.youtube-nocookie.com/embed/hucNlh9-Fik",
    titulo: "Tema de Evil Morty",
    descripcion: "La música que acompaña la revelación de Evil Morty y su agenda oscura contra Rick."
  },
  {
    id: "video5",
    youtubeId: "https://www.youtube-nocookie.com/embed/3YFW5HoAeKo",
    titulo: "Mundo Cronenberg",
    descripcion: "Un experimento de Rick convierte a todos en criaturas grotescas, generando un apocalipsis biológico."
  },
  {
    id: "video7",
    youtubeId: "https://www.youtube-nocookie.com/embed/l5wvqKcqL7c",
    titulo: "Señor Meeseeks",
    descripcion: "Rick crea un Meeseeks para cumplir un deseo trivial, lo que desata caos absurdamente divertido."
  },
  {
    id: "video8",
    youtubeId: "https://www.youtube-nocookie.com/embed/R0p8gk_zHSA",
    titulo: "Canción de Tiny Rick",
    descripcion: "Rick se convierte en adolescente y canta una canción para demostrar que quiere volver a casa."
  },
  {
    id: "video9",
    youtubeId: "https://www.youtube-nocookie.com/embed/nEiM6YSRFjk",
    titulo: "El gato misterioso",
    descripcion: "Un gato parlante con un oscuro misterio obliga a Rick y Morty a investigar su origen."
  },
  {
    id: "video10",
    youtubeId: "https://www.youtube-nocookie.com/embed/YeaWpr8umZc",
    titulo: "Recuerdos borrados",
    descripcion: "Morty descubre memorias eliminadas que lo hacen cuestionarse su realidad y decisiones pasadas."
  },
  {
    id: "video11",
    youtubeId: "https://www.youtube-nocookie.com/embed/uw7dvyyl8W8",
    titulo: "Gazorpazorpfield",
    descripcion: "Parodia delirante que mezcla a Garfield con la violencia exagerada de Gazorpazorp."
  },
  {
    id: "video12",
    youtubeId: "https://www.youtube-nocookie.com/embed/AmubMqRNsEo",
    titulo: "Señor Poopybutthole",
    descripcion: "Aparición sorpresa del entrañable personaje: su vida da un giro impactante."
  },
  {
    id: "video13",
    youtubeId: "https://www.youtube-nocookie.com/embed/X7HmltUWXgs",
    titulo: "Robot mantequilla",
    descripcion: "Un robot cuya única función es pasar mantequilla: una exploración absurda de propósito y existencia."
  },
  {
    id: "video14",
    youtubeId: "https://www.youtube-nocookie.com/embed/4IezmUT2I3k",
    titulo: "Jazz de serpientes",
    descripcion: "Rick y Morty se ven inmersos en un concierto de jazz organizado por serpientes interdimensionales."
  },
  {
    id: "video15",
    youtubeId: "https://www.youtube-nocookie.com/embed/rsNOQP8QoNI",
    titulo: "Plan del cubo de ácido",
    descripcion: "Rick pone en marcha un plan con un cubo de ácido para escapar de una situación insostenible."
  },
  {
    id: "video16",
    youtubeId: "https://www.youtube-nocookie.com/embed/VNtHLmBVEr0",
    titulo: "Unity y Rick",
    descripcion: "La relación de Rick con la entidad colectiva Unity expone temas de control y dependencia emocional."
  },
  {
    id: "video17",
    youtubeId: "https://www.youtube-nocookie.com/embed/BAZETPrhtFc",
    titulo: "Rick tóxico",
    descripcion: "Rick revela su yo más destructivo: episodios de comportamiento tóxico y redención cuestionable."
  },
  {
    id: "video18",
    youtubeId: "https://www.youtube-nocookie.com/embed/hdssrrfw5tc",
    titulo: "La traición de Tammy",
    descripcion: "Tammy traiciona a Birdperson en un emotivo episodio que desvela alianzas inesperadas."
  },
  {
    id: "video19",
    youtubeId: "https://www.youtube-nocookie.com/embed/LmxTc5BdOUI",
    titulo: "Parásitos",
    descripcion: "Rick y Morty enfrentan parásitos que alteran sus recuerdos y ponen en peligro su identidad."
  },
  {
    id: "video20",
    youtubeId: "https://www.youtube-nocookie.com/embed/xWbakm4qBQc",
    titulo: "Noob Noob",
    descripcion: "El personaje olvidado entre los Vengadores recibe su merecido reconocimiento."
  },
  {
    id: "video21",
    youtubeId: "https://www.youtube-nocookie.com/embed/6crlvh90xq8",
    titulo: "Worldender",
    descripcion: "Los Vengadores Interestelares se enfrentan a Worldender en una misión que sale mal."
  },
  {
    id: "video22",
    youtubeId: "https://www.youtube-nocookie.com/embed/qDr9axb7X7E",
    titulo: "Gromflomitas",
    descripcion: "El Imperio Gromflomita orquesta un ataque al Consejo Galáctico con consecuencias serias."
  },
  {
    id: "video23",
    youtubeId: "https://www.youtube-nocookie.com/embed/FRrQF5SCr1s",
    titulo: "Historia de C-137",
    descripcion: "Se desvela el pasado trágico y complejo de Rick del universo C-137."
  },
  {
    id: "video24",
    youtubeId: "https://www.youtube-nocookie.com/embed/PlLcZ5VRegg",
    titulo: "Resurrección de Birdperson",
    descripcion: "Birdperson renace tras un evento catastrófico en un momento emocional clave."
  },
  {
    id: "video25",
    youtubeId: "https://www.youtube-nocookie.com/embed/aHENf9_eF9A",
    titulo: "Protección a Summer",
    descripcion: "Rick activa un modo sobreprotector para salvar a Summer de un peligro inminente."
  }
];




// ───── 2. Estilos ─────
const styles = {
  container: {

    fontFamily: "'Rubik', sans-serif",
    color: '#00ffcc',
    minHeight: '100vh',
    paddingTop: '5rem',
    paddingRight: '2rem',
    paddingBottom: '2rem',
    paddingLeft: '2rem',
    textAlign: 'center',
  },
  title: {
    textShadow: '0 0 5px #00ffcc, 0 0 10px #00ffaa',
    marginBottom: '2rem',
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    background: "rgba(4, 120, 6, 0.08)", 
    border: "2px solid rgb(0, 255, 76)",
    borderRadius: "15px",
    padding: "1rem",
    boxShadow: "0 0 10px rgba(0, 255, 38, 0.4)", 
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  cardHover: { transform: "scale(1.05)", boxShadow: "0 0 20px rgba(12, 221, 89, 0.7)" }, 
  iframe: {
    width: "100%",
    aspectRatio: "16/9",
    border: "none",
    borderRadius: "10px",
    marginBottom: "0.5rem",
  },
  h2: { margin: "0.5rem 0", color: "#0055aa" }, 
  p: { color: "#555555", fontSize: "0.9rem" }, 
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "2rem",
  },
  pageBtn: {
    background: "transparent",
    border: "2px solid rgb(0, 255, 47)", 
    color: "#00aaff", 
    borderRadius: "8px",
    padding: "0.4rem 1rem",
    cursor: "pointer",
    fontFamily: "'Rubik', sans-serif",
    fontSize: "1rem",
    transition: "background 0.3s, color 0.3s",
  },
  pageBtnActive: {
    background: "#00ffaa", 
    color: "#ffffff", 
  },
};

// ───── 3. Componente principal ─────
export default function Videos() {
  const [page, setPage] = useState(1);
  const videosPerPage = 6;
  const totalPages = Math.ceil(allVideos.length / videosPerPage);
  const start = (page - 1) * videosPerPage;
  const currentVideos = allVideos.slice(start, start + videosPerPage);
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div style={styles.container}>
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