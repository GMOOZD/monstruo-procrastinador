import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);
  const [portals, setPortals] = useState([]);
  const [showVideo, setShowVideo] = useState(false);
  const starsRef = useRef(null);

  useEffect(() => {
    setFadeIn(true);
    createStars(600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleResize = () => {
    createStars(600);
  };

  const createStars = (count) => {
    const canvas = starsRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    let starsArray = [];
    for (let i = 0; i < count; i++) {
      starsArray.push({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.2 + 0.3,
        alpha: Math.random(),
        delta: 0.003 + Math.random() * 0.01,
        vy: (Math.random() - 0.5) * 0.15,
        vx: (Math.random() - 0.5) * 0.15,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      const gradient = ctx.createRadialGradient(w / 2, h / 2, w / 10, w / 2, h / 2, w);
      gradient.addColorStop(0, "#001522");
      gradient.addColorStop(1, "#000010");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      starsArray.forEach((star) => {
        star.alpha += star.delta;
        if (star.alpha <= 0 || star.alpha >= 1) star.delta = -star.delta;
        star.x += star.vx;
        star.y += star.vy;
        if (star.x < 0 || star.x > w) star.vx = -star.vx;
        if (star.y < 0 || star.y > h) star.vy = -star.vy;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(0, 255, 204, ${star.alpha})`;
        ctx.shadowColor = "#00ffcc";
        ctx.shadowBlur = 6;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };
    animate();
  };

  const handleAddPortal = (e) => {
    const size = 120 + Math.random() * 100;
    setPortals((old) => [
      ...old,
      {
        id: Math.random(),
        x: e.clientX - size / 2,
        y: e.clientY - size / 2,
        size,
      },
    ]);
  };

  const handleContinue = () => {
    setShowVideo(true);
  };

  const handleSkip = () => {
    navigate("/login");
  };

  return (
    <div
      onClick={handleAddPortal}
      style={{ ...styles.container, ...(fadeIn ? styles.fadeIn : {}) }}
    >
      <canvas ref={starsRef} style={styles.canvas} />

      {portals.map((portal) => (
        <div
          key={portal.id}
          className="portal"
          style={{
            "--top": portal.y + "px",
            "--left": portal.x + "px",
            "--size": portal.size + "px",
            position: "fixed",
            top: portal.y,
            left: portal.x,
            width: portal.size,
            height: portal.size,
          }}
        />
      ))}

      <h1 style={styles.title} className="glitch" data-text="RICK Y MORTY COMPANION APP">
        RICK Y MORTY COMPANION APP
      </h1>

      <p style={styles.subtitle}>
        EXPLORA PERSONAJES, EPISODIOS Y DIMENSIONES DEL MULTIVERSO.
      </p>
      <p style={styles.subtitle}>
        CREATORS: INÉS LAMARCA, PABLO MORETA, GUILLERMO MOVILLA
      </p>

      <button onClick={handleContinue} style={styles.button}>
        ENTRAR AL PORTAL
      </button>

      {showVideo && (
        <div style={styles.videoOverlay}>
          <video
            src="/video-intro.mp4"
            style={styles.video}
            autoPlay
            controls={false}
            onEnded={handleSkip}
          />
          <button style={styles.skipButton} onClick={handleSkip}>
            SKIP →
          </button>
        </div>
      )}

      <style>{`
        .glitch {
          position: relative;
          color: #00ffcc;
          font-weight: 900;
          font-size: 3.5rem;
          text-transform: uppercase;
          text-align: center;
          animation: neonGlow 1.5s ease-in-out infinite alternate;
          user-select: none;
        }
        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          left: 0; right: 0;
          opacity: 0.8;
          clip: rect(0, 900px, 0, 0);
        }
        .glitch::before {
          animation: glitchTop 1s infinite linear alternate-reverse;
          color: #00ffaa;
          z-index: -1;
          top: -2px;
          left: 2px;
          text-shadow: -2px 0 #ff00c8;
        }
        .glitch::after {
          animation: glitchBottom 1.5s infinite linear alternate;
          color: #00ffaa;
          z-index: -1;
          top: 2px;
          left: -2px;
          text-shadow: 2px 0 #00fff7;
        }

        @keyframes glitchTop {
          0% { clip: rect(0, 9999px, 5px, 0); transform: translate(0); }
          50% { clip: rect(10px, 9999px, 15px, 0); transform: translate(-2px, -2px); }
          100% { clip: rect(0, 9999px, 5px, 0); transform: translate(0); }
        }

        @keyframes glitchBottom {
          0% { clip: rect(20px, 9999px, 25px, 0); transform: translate(0); }
          50% { clip: rect(5px, 9999px, 10px, 0); transform: translate(2px, 2px); }
          100% { clip: rect(20px, 9999px, 25px, 0); transform: translate(0); }
        }

        @keyframes neonGlow {
          0% {
            text-shadow: 0 0 5px #00ffcc, 0 0 10px #00ffcc, 0 0 20px #00ffcc,
              0 0 40px #00ffcc, 0 0 80px #00ffcc;
          }
          100% {
            text-shadow: 0 0 10px #00ffaa, 0 0 20px #00ffaa, 0 0 30px #00ffaa,
              0 0 60px #00ffaa, 0 0 90px #00ffaa;
          }
        }

        .portal {
          border-radius: 50%;
          background: radial-gradient(circle at center, #003322 40%, #001100 90%);
          box-shadow: 0 0 20px #00ff99, inset 0 0 40px #00ffbb;
          border: 3px solid #00ff99;
          filter: drop-shadow(0 0 10px #00ff99);
          pointer-events: none;
          z-index: 1;
          transform-style: preserve-3d;
          animation: portalPulse 3s ease-in-out infinite;
        }

        .portal::before,
        .portal::after {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          border-radius: 50%;
          border: 2px solid #00ffaa;
          width: 130%;
          height: 130%;
          transform-origin: center;
          filter: drop-shadow(0 0 5px #00ffbb);
        }

        .portal::before {
          animation: spin360 6s linear infinite;
          margin-left: -65%;
          margin-top: -65%;
          opacity: 0.7;
        }

        .portal::after {
          border-color: #00ddaa;
          animation: spin360Reverse 9s linear infinite;
          margin-left: -70%;
          margin-top: -70%;
          opacity: 0.4;
          width: 150%;
          height: 150%;
        }

        @keyframes portalPulse {
          0%, 100% {
            box-shadow: 0 0 20px #00ff99, inset 0 0 40px #00ffbb, 0 0 35px #00ffaa;
            filter: drop-shadow(0 0 15px #00ff99);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 35px #00ffaa, inset 0 0 60px #00ffcc, 0 0 50px #00ffee;
            filter: drop-shadow(0 0 25px #00ffcc);
            transform: scale(1.1);
          }
        }

        @keyframes spin360 {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin360Reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    backgroundColor: "#000010",
    position: "relative",
    userSelect: "none",
    cursor: "crosshair",
    opacity: 0,
    transition: "opacity 2s ease",
  },
  fadeIn: {
    opacity: 1,
  },
  canvas: {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 0,
    pointerEvents: "none",
    display: "block",
  },
  title: {
    color: "#00ffcc",
    textAlign: "center",
    marginTop: "15vh",
    fontWeight: "900",
    fontSize: "3.5rem",
    textTransform: "uppercase",
    userSelect: "none",
    zIndex: 10,
    position: "relative",
  },
  subtitle: {
    color: "#00ffaa",
    textAlign: "center",
    fontWeight: "600",
    fontSize: "1.2rem",
    marginTop: 12,
    userSelect: "none",
    zIndex: 10,
    position: "relative",
  },
  button: {
    cursor: "pointer",
    fontSize: 18,
    fontWeight: "bold",
    padding: "12px 36px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#00ffaa",
    color: "#001100",
    marginTop: 35,
    userSelect: "none",
    position: "relative",
    zIndex: 10,
    alignSelf: "center",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    transition: "background-color 0.3s ease",
  },
  videoOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    zIndex: 100,
  },
  video: {
    width: "90%",
    maxWidth: "800px",
    borderRadius: "12px",
    boxShadow: "0 0 30px #00ffaa",
  },
  skipButton: {
    marginTop: "20px",
    fontSize: "1rem",
    padding: "10px 24px",
    backgroundColor: "#00ffaa",
    color: "#001100",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    zIndex: 101,
  },
};
