// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout/Layout";
import KasusPage from "./pages/KasusPage";
import JadwalPage from "./pages/JadwalPage";
import BerkasPage from "./pages/BerkasPage";
import InputPage from "./pages/InputPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import "react-datepicker/dist/react-datepicker.css";
import "./App.css";

// Protected Route
const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("auth");
  return isAuth ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Layout>
            {" "}
            {/* ✅ Layout selalu ada */}
            <Routes>
              {/* Public */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Private */}
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <KasusPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/input"
                element={
                  <PrivateRoute>
                    <InputPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/jadwal"
                element={
                  <PrivateRoute>
                    <JadwalPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/berkas"
                element={
                  <PrivateRoute>
                    <BerkasPage />
                  </PrivateRoute>
                }
              />
            </Routes>
          </Layout>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
