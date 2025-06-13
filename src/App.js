import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuthContext } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Characters from "./pages/Characters";
import CharacterDetail from "./pages/CharacterDetail";
import Episodes from "./pages/Episodes";
import Locations from "./pages/Locations";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
import Games from "./pages/Games";

function AppContent() {
  const location = useLocation();
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const { color } = useTheme();

  useEffect(() => {
    document.body.style.background = color;
    if (color === "black") {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    return () => {
      document.body.classList.remove("dark-mode");
      document.body.style.background = "white";
    };
  }, [color]);

  const hideNavbar = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Públicas */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Protegidas */}
        <Route
          path="/characters"
          element={
            <PrivateRoute>
              <Characters />
            </PrivateRoute>
          }
        />
        <Route
          path="/characters/:id"
          element={
            <PrivateRoute>
              <CharacterDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/episodes"
          element={
            <PrivateRoute>
              <Episodes />
            </PrivateRoute>
          }
        />
        <Route
          path="/locations"
          element={
            <PrivateRoute>
              <Locations />
            </PrivateRoute>
          }
        />
        <Route
          path="/games"
          element={
            <PrivateRoute>
              <Games />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <ThemeProvider>
          <Router>
            <AppContent />
          </Router>
        </ThemeProvider>
      </AuthProvider>
    </CartProvider>
  );
}

export default App;
