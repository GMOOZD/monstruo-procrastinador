import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuthContext();
  const { color, changeColor } = useTheme();
  // Destructure removeFromCart from useCart
  const { carrito, limpiarCarrito, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    limpiarCarrito();
    setOpen(false);
    navigate("/");
  };

  const colorOptions = [
    { label: "Intergaláctico", value: "#080339" },
    { label: "Oscuro", value: "black" },
    { label: "Verde Rick", value: "#70e000" },
    { label: "Claro", value: "white" }
  ];

  // Calcula el total del carrito
  const totalCarrito = carrito.reduce((sum, ep) => sum + (Number(ep.price) || 0), 0);

  // 👇 Simple generador de estrellas
  // Consider moving this effect into a custom hook or a dedicated component
  // if it becomes more complex, or if you need to control its lifecycle more precisely.
  // For this example, we'll keep it as is, but be aware of its potential impact
  // on component re-renders if not optimized.
  setInterval(() => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * navbar.offsetWidth + 'px';
    star.style.top = navbar.offsetHeight + 'px';
    star.style.animationDuration = (2 + Math.random() * 2) + 's';

    navbar.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, 4000);
  }, 400);

  return (
    <nav className="navbar">
      <Link to="/profile">Línea de Tiempo</Link>
      <Link to="/characters">Personajes</Link>
      <Link to="/episodes">Comprar</Link>
      <Link to="/games">Juegos</Link>
      {user && <Link to="/locations">Videos</Link>}

      {user && (
        <div className="hamburger-menu" style={{ position: "relative" }}>
          <button
            className="hamburger-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menú de usuario"
            style={{ position: "relative" }}
          >
            &#9776;
            {carrito.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  right: -10,
                  background: "#e53935",
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  padding: "2px 6px",
                  minWidth: 18,
                  minHeight: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.12)"
                }}
              >
                {carrito.length}
              </span>
            )}
          </button>
          {open && (
            <div className="menu-content">
              <span><strong>{user.username}</strong></span>
              <label htmlFor="theme-select" style={{ fontWeight: "bold" }}>Tema:</label>
              <select
                id="theme-select"
                value={color}
                onChange={e => changeColor(e.target.value)}
                style={{ margin: "0.5rem 0" }}
              >
                {colorOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              <div className="cart-menu" style={{
                margin: "1rem 0",
                borderTop: "1px solid #eee",
                paddingTop: "1rem"
              }}>
                <strong>Carrito ({carrito.length})</strong>
                {carrito.length === 0 ? (
                  <div>Carrito vacío</div>
                ) : (
                  <ul style={{ paddingLeft: 20, maxHeight: 120, overflowY: "auto" }}>
                    {carrito.map((ep, idx) => (
                      <li key={ep.id || idx} style={{ fontSize: 13, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span>
                          <strong>{ep.name || ep.titulo}</strong> (T{ep.temporada}) – ${ep.price}
                        </span>
                        <button
                          onClick={() => removeFromCart(ep.id)} // Call removeFromCart with the item's ID
                          style={{
                            marginLeft: 10,
                            background: "#e53935",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            padding: "4px 8px",
                            cursor: "pointer",
                            fontSize: "0.7em"
                          }}
                        >
                          Quitar
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div style={{ marginTop: 6 }}>
                  <strong>Total: </strong>${totalCarrito}
                </div>
              </div>

              <button onClick={handleLogout}>Salir</button>
            </div>
          )}
        </div>
      )}

      {!user && <Link to="/login">Login</Link>}
    </nav>
  );
}