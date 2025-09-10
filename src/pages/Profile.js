// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, userAvatar } = useAuthContext();
  const navigate = useNavigate();

  const [showNextBtn, setShowNextBtn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowNextBtn(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Color de la franja según avatar
  const nameBgColor = userAvatar === "niña" ? "#ff3579" : "#00abf0";

  return (
    <div style={styles.container}>
      {/* Franja de nombre y avatar (solo ajustada al contenido) */}
      <div style={{ ...styles.nameBar, backgroundColor: nameBgColor }}>
        <div style={styles.nameAvatarWrapper}>
          <h2 style={styles.username}>{user?.name}</h2>
          <img
            src={userAvatar === "niña" ? "/boton_niña.svg" : "/boton_niño.svg"}
            alt="avatar"
            style={styles.avatarBtn}
          />
        </div>
      </div>

      {/* Contenido principal: Sabio, Piter + texto + botón */}
      <div style={styles.content}>
        <div style={styles.leftBox}>
          <img src="/sabio_guia2.png" alt="sabio" style={styles.sabio} />
        </div>

        <div style={styles.rightBox}>
          <img src="/piter01.png" alt="piter" style={styles.piter} />
          <div style={styles.storyWrapper}>
            <div style={styles.storyWrapper}>
  <p style={styles.story}>Había una vez un niño</p>
  <p style={styles.story}>llamado Piter.</p>
</div>
            {showNextBtn && (
              <button
                onClick={() => navigate("/profile2")}
                style={styles.btn}
                aria-label="Siguiente"
              >
                <img
                  src="/boton_siguiente.svg"
                  alt="Siguiente"
                  style={styles.btnImg}
                  className="pulse"
                />
              </button>
            )}
          </div>
        </div>
      </div>

      <style>
        {`
          .pulse {
            animation: pulseAnim 1.5s infinite;
          }
          @keyframes pulseAnim {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "3vh 5vw",
    background: "#cfead5 url('/background.png') no-repeat center center / cover",
    fontFamily: "'Comic Neue', cursive",
    boxSizing: "border-box",
  },
  nameBar: {
  display: "inline-flex",       // solo ancho del contenido
  justifyContent: "flex-end",   // contenido a la derecha dentro de la franja
  alignItems: "center",
  padding: "0.6rem 1rem",
  marginBottom: "3vh",
  borderRadius: "15px",
  marginLeft: "auto",           // empuja la franja al borde derecho del card
  boxSizing: "border-box",
},
  nameAvatarWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "0.8rem",
  },
  username: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "white",
    margin: 0,
  },
  avatarBtn: {
    width: "50px",
    height: "50px",
    cursor: "pointer",
  },
  content: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "4vw",
    width: "100%",
    flex: 1,
  },
  leftBox: {
    flex: "1",
    display: "flex",
    justifyContent: "flex-start",
  },
  rightBox: {
    flex: "1",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2vh",
  },
  sabio: {
    maxHeight: "80vh",
    width: "auto",
    objectFit: "contain",
  },
  piter: {
    maxHeight: "55vh",
    width: "auto",
    marginRight: "15rem",
    objectFit: "contain",
  },
  storyWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
  },
  story: {
    fontSize: "1.6rem",
    color: "#333",
    fontWeight: "500",
    textAlign: "center",
    margin: 0,
  },
  btn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
  btnImg: {
    width: "180px",
    height: "auto",
  },
};
