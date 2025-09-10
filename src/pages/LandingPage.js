// src/pages/LandingPage.jsx
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => { setFadeIn(true); }, []);

  // 👉 Lógica: primera pantalla
  const handleContinue = () => setShowGuide(true);

  return (
    <div style={{ ...styles.container, ...(fadeIn ? styles.fadeIn : {}) }}>
      {/* Fondo */}
      <div style={styles.bgImage} aria-hidden="true" />

      {/* Intro (pantalla 1) */}
      {!showGuide && (
        <>
          {/* Avión detrás del monstruo */}
          <img
            src="/avion.png"
            alt="Avión decorativo"
            style={styles.decorAvion}
            draggable="false"
          />

          {/* Monstruo */}
          <img
            src="/mounstruo.png"
            alt="Monstruo procrastinador"
            style={styles.monster}
            draggable="false"
          />
          
          {/* Imagen decorativa: balón de fútbol */}
          <img
            src="/futbol.png"
            alt="Balón decorativo"
            style={styles.decorFutbol}
            draggable="false"
          />

          {/* Monstruo más grande y apoyado en el borde inferior */}
          
          <img
            src="/mounstruo.png"
            alt="Monstruo procrastinador"
            style={styles.monster}
            draggable="false"
          />

          {/* Bloque de título + copy + botón (todo se centra entre sí) */}
          <div style={styles.textBlock}>
            <h1 style={styles.title}>
              <span style={styles.hola}>¡HOLA!</span>
              <br />
              <span style={{ ...styles.soyEl, display: "block", textAlign: "right" }}>
               ¡SOY EL
              </span>
              <br />
              <span style={styles.monstruoWord}>MONSTRUO</span>
              <br />
              <span style={styles.procrastinadorWord}>PROCRASTINADOR!</span>
              </h1>
              
            {/* Copy dentro de cuadro blanco */}
            <div style={styles.copyCard}>
              <p style={styles.supportText}>
                <em>Un monstruo travieso ha llegado.</em><br />
                Tu misión es vencer la pereza y conquistar cada reto.
                <br />
                ¡Explora, aprende y demuestra tu poder creativo!
              </p>
            </div>

            {/* Botón centrado respecto al bloque */}
            <button onClick={handleContinue} style={styles.enterBtnInline} aria-label="Entrar">
              <img src="/boton_entrar.svg" alt="Entrar" style={styles.enterImg} draggable="false" />
            </button>
          </div>
        </>
      )}

      {/* Segunda pantalla: Sabio Guía (sin cambios) */}
      {showGuide && (
  <div style={styles.overlay}>
    {/* Columna izquierda: Sabio */}
    <div style={styles.guideCol}>
      <img
        src="/sabio_guia1.png"
        alt="Sabio guía"
        style={styles.guide}
        draggable="false"
      />
    </div>

    {/* Columna derecha: Tarjeta + botón */}
    <div style={styles.textBlockGuide}>
      {/* Tarjeta blanca */}
      <div style={styles.copyCardGuide}>
        <h1 style={{ ...styles.titleGuide, ...styles.strokeHeavy }}>
          ¡Hola, hola!
        </h1>

        <p style={styles.supportTextGuide}>
          Soy el Sabio Guía, y te llevaré 
          <br />
          en una aventura increíble.
          <br />
          Una historia llena de decisiones, emociones…
          <br />
          ¡y un monstruo travieso al que deberás vencer!
          <br />
          Te contaré de Peter, un niño curioso y divertido, 
          <br />
          pero que siempre deja todo para después.
          <br />
          Escucha bien, porque al final, ¡podrías ser tú 
          <br />
          quien derrote al Monstruo Procrastinador!
          <br />
          ¿Listo para ayudar?
        </p>
      </div>

      {/* Botón alineado a la derecha del cuadro */}
      <div style={styles.ctaWrapperRight}>
        <button
          onClick={() => navigate("/registro")}
          style={styles.skipBtn}
          aria-label="Comenzar la aventura"
        >
          <img
            src="/boton_aventura.svg"
            alt="Comenzar la aventura"
            style={styles.skipImg}
            draggable="false"
          />
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

/* === Estilos === */
const styles = {
  container: {
    position: "relative",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    userSelect: "none",
    opacity: 0,
    transition: "opacity 800ms ease",
    backgroundColor: "#cfead5",
  },
  fadeIn: { opacity: 1 },

  bgImage: {
    position: "absolute",
    inset: 0,
    backgroundImage: "url('/background.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    zIndex: 0,
  },

  /* === Intro === */
  decorAvion: {
  position: "absolute",
  bottom: "9vh",   // 👈 ajusta la altura según quieras que vuele
  right: "45vw",    // 👈 un poco a la derecha del borde izquierdo
  width: "150px",  // 👈 tamaño del avión (ajústalo según imagen)
  height: "auto",
  zIndex: 0,       // detrás del monstruo
  transform: "rotate(-5deg)", // opcional: darle inclinación
},

  monster: {
    position: "absolute",
    left: "2.5vw",
    bottom: 0,
    maxHeight: "85vh",     // más grande
    width: "auto",
    zIndex: 1,
    pointerEvents: "none",
  },

  decorFutbol: {
  position: "absolute",
  bottom: "2vh",   // pegado al borde inferior
  right: "3vw",    // pegado al borde derecho
  width: "220px",  // tamaño del balón
  height: "auto",
  zIndex: 2,       // 👈 si quieres que esté encima del monstruo, usa 2; si debajo, pon 0
  opacity: 0.95,   // opcional, un poco translúcido
  },

  textBlock: {
    position: "absolute",
    top: "9vh",
    right: "7vw",
    maxWidth: "500px",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "0.1rem",
  },

  // Contornos (compatibles con WebKit/Chromium + fallback con sombras)
  strokeHeavy: {
    WebkitTextStroke: "5px #ffffffff",
    textShadow:
      "2px 0 0 #000,-2px 0 0 #000,0 2px 0 #000,0 -2px 0 #000,1px 1px 0 #000,-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000",
  },
  strokeMedium: {
    WebkitTextStroke: "3px #ffffffff",
    textShadow:
      "2px 0 0 #000,-2px 0 0 #000,0 2px 0 #000,0 -2px 0 #000,1px 1px 0 #000,-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000",
  },

  // Jerarquía del título (según wireframe)
  title: {
  margin: 0,
  fontWeight: 900,
  fontFamily: `'ARCO', sans-serif`,
  lineHeight: 0.6, // 👈 espaciado mínimo entre líneas
},

hola: { 
  display: "block",
  color: "#EFD552",
  fontSize: "9rem",       // 👈 gigante, ocupa todo el ancho
  textAlign: "left",
  WebkitTextStroke: "4px #ffffffff"
},

soyEl: { 
  display: "block",
  color: "#7EC8E0",
  fontSize: "4rem",     // 👈 casi la mitad de HOLA
  textAlign: "right",     // 👈 pegado a la derecha
  WebkitTextStroke: "4px #ffffffff"
},

monstruoWord: { 
  display: "block",
  color: "#FF7043",
  fontSize: "5rem",     // 👈 ancho completo como HOLA
  textAlign: "left",
  WebkitTextStroke: "4px #ffffffff"
},

procrastinadorWord: { 
  display: "block",
  color: "#FF7043",
  fontSize: "3rem",     // 👈 mismo ancho del cuadro
  textAlign: "left",
  WebkitTextStroke: "4px #ffffffff"
},


  // Copy en tarjeta blanca
  copyCard: {
    background: "#ffffffff",
    marginTop: "2rem",
    marginBottom: "2rem",
    borderRadius: "14px",
    padding: "1rem 1.25rem",
    boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
  },
  supportText: {
    margin: 0,
    color: "#286024",
    fontSize: "clamp(16px, 1.4vw, 20px)",
    lineHeight: 1.45,
    fontFamily: `'LettersForLearners', sans-serif`,
    textAlign: "left",
  },

  // Botón centrado respecto al bloque derecho (no absoluto global)
  enterBtnInline: {
    background: "transparent",
    border: "none",
    padding: 0,
    cursor: "pointer",
    alignSelf: "center",      // centrado bajo copy & título
    marginTop: "0.5rem",
  },
  enterImg: { width: 200, height: "auto", display: "block" },

  /* === Pantalla Guía === */
overlay: {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "6vw",
  zIndex: 10,
},

guideCol: {
  flex: "0 0 46%",
  display: "flex",
  justifyContent: "flex-start",
},

guide: {
  maxHeight: "90vh",
  width: "auto",
  pointerEvents: "none",
},

textBlockGuide: {
  flex: "0 0 52%",   // 👈 antes 42%, ahora más ancho
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  zIndex: 11,
  textAlign: "left",
},

copyCardGuide: {
  background: "#fff",
  borderRadius: "14px",
  padding: "1.25rem 1.5rem",
  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
  width: "100%",       // ocupa todo el ancho de su columna
  maxWidth: "560px",   // 👈 subí el límite (antes 500px)
  minHeight: "200px",
  height: "auto",
},

ctaWrapperRight: {
  display: "flex",
  justifyContent: "flex-end", // 👈 botón a la derecha
  marginTop: "0.5rem",
},

titleGuide: {
  color: "#EFD552",
  fontSize: "2.8rem",
  marginBottom: "1rem",
  fontFamily: `'ARCO', sans-serif`,
},

supportTextGuide: {
  color: "#286024",
  fontSize: "1.1rem",
  lineHeight: 1.6,
  marginBottom: "2rem",
  fontFamily: `'LettersForLearners', sans-serif`,
},

skipBtn: { 
  background: "transparent", 
  border: "none", 
  cursor: "pointer" 
},

skipImg: { 
  width: 220, 
  height: "auto", 
  display: "block" 
},
}
