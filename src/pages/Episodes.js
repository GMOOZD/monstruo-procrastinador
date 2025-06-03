import { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Episodes() {
  const [temporadas, setTemporadas] = useState([]);
  const [temporadaSeleccionada, setTemporadaSeleccionada] = useState(null);
  const [error, setError] = useState("");
  const { carrito, setCarrito, limpiarCarrito } = useCart();

  useEffect(() => {
    axios
      .get("https://mock.apidog.com/m1/912109-894454-default/temporadas")
      .then((res) => setTemporadas(res.data))
      .catch(() => setError("Error al consultar la API."));
  }, []);

  const handleSelect = (e) => {
    const numero = Number(e.target.value);
    const temp = temporadas.find((t) => Number(t.season_number) === numero);
    setTemporadaSeleccionada(temp || null);
  };

  const agregarAlCarrito = (episodio, temporada) => {
    setCarrito((prev) => [
      ...prev,
      {
        ...episodio,
        temporada: temporada.season_number,
      },
    ]);
  };

  const handleGuardar = () => {
    localStorage.setItem("carrito_rickmorty", JSON.stringify(carrito));
    alert("¡Carrito guardado!");
  };

  const handleVaciarCarrito = () => {
    if (window.confirm("¿Seguro que quieres vaciar el carrito?")) {
      limpiarCarrito();
    }
  };

  return (
    <div>
      <h2>Selecciona una temporada de Rick y Morty</h2>
      {temporadas.length === 0 && !error && <p>Cargando temporadas...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {temporadas.length > 0 && (
        <select onChange={handleSelect} defaultValue="">
          <option value="" disabled>
            -- Selecciona temporada --
          </option>
          {temporadas.map((t) => (
            <option key={t.season_number} value={t.season_number}>
              Temporada {t.season_number}
            </option>
          ))}
        </select>
      )}

      {carrito.length > 0 && (
        <div
          style={{
            border: "1px solid #70e000",
            borderRadius: "12px",
            padding: "1rem",
            background: "rgba(80, 80, 80, 0.65)",
            color: "#fff",
            maxWidth: 400,
            margin: "2rem 0",
          }}
        >
          <h4 style={{ color: "#fff" }}>Carrito de Compras</h4>
          <ul>
            {carrito.map((ep, idx) => (
              <li key={ep.id || idx}>
                <strong>
                  {ep.name || ep.titulo || `Episodio ${ep.episode_number || ""}`}
                </strong>{" "}
                (T{ep.temporada})
              </li>
            ))}
          </ul>
          <p>
            <strong>Total:</strong> $
            {carrito.reduce((suma, ep) => suma + (Number(ep.price) || 0), 0)}
          </p>
          <button
            onClick={handleGuardar}
            style={{
              marginTop: "1rem",
              background: "#70e000",
              color: "#222",
              border: "none",
              borderRadius: "4px",
              padding: "0.4rem 1rem",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Guardar
          </button>
          <button
            onClick={handleVaciarCarrito}
            style={{
              marginTop: "1rem",
              marginLeft: "1rem",
              background: "#e53935",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "0.4rem 1rem",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Vaciar carrito
          </button>
        </div>
      )}

      {temporadaSeleccionada && (
        <div
          style={{
            marginTop: "2rem",
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "2rem",
            maxWidth: 900,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <h3>
            Temporada {temporadaSeleccionada.season_number}
            {temporadaSeleccionada.name && <>: {temporadaSeleccionada.name}</>}
          </h3>
          <ul>
            {Object.entries(temporadaSeleccionada).map(
              ([key, value]) =>
                key !== "episodes" && (
                  <li key={key}>
                    <strong>{key}:</strong>{" "}
                    {typeof value === "object"
                      ? JSON.stringify(value)
                      : value}
                  </li>
                )
            )}
          </ul>
          {Array.isArray(temporadaSeleccionada.episodes) && (
            <>
              <h4 style={{ marginTop: "1.5rem" }}>Temas</h4>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                {temporadaSeleccionada.episodes.map((ep, idx) => (
                  <div
                    key={ep.id || idx}
                    style={{
                      border: "1px solid #e0e0e0",
                      borderRadius: "8px",
                      padding: "1rem",
                      minWidth: 220,
                      background: "rgba(80, 80, 80, 0.65)",
                      color: "#fff",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                      flex: "1 1 220px",
                    }}
                  >
                    <h5 style={{ margin: "0 0 0.5rem 0", color: "#fff" }}>
                      Episodio {ep.episode_number || idx + 1}
                    </h5>
                    <ul style={{ paddingLeft: "1em", margin: 0 }}>
                      {Object.entries(ep).map(([field, val]) =>
                        field !== "price" ? (
                          <li key={field}>
                            <strong>{field}:</strong>{" "}
                            {typeof val === "object"
                              ? JSON.stringify(val)
                              : val?.toString()}
                          </li>
                        ) : null
                      )}
                    </ul>
                    {ep.price && (
                      <button
                        onClick={() =>
                          agregarAlCarrito(ep, temporadaSeleccionada)
                        }
                        style={{
                          marginTop: "0.5rem",
                          background: "#70e000",
                          color: "#222",
                          border: "none",
                          borderRadius: "4px",
                          padding: "0.4rem 1rem",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                      >
                        Comprar (${ep.price})
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
