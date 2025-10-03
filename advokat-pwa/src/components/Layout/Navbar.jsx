// src/components/Layout/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { FiLogOut } from "react-icons/fi";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const closeNavbar = () => {
    setIsNavbarOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup navbar ketika route berubah
  useEffect(() => {
    closeNavbar();
  }, [location.pathname]);

  // Tutup navbar ketika klik di luar navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      const navbar = document.querySelector(".navbar");
      if (isNavbarOpen && navbar && !navbar.contains(event.target)) {
        closeNavbar();
      }
    };

    if (isNavbarOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isNavbarOpen]);

  const handleLogout = () => {
    logout();
    navigate("/login");
    closeNavbar();
  };

  const navItems = [
    { path: "/", label: "Home", icon: "📋" },
    { path: "/jadwal", label: "Jadwal", icon: "📅" },
    { path: "/berkas", label: "Berkas", icon: "💬" },
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold fs-4 d-flex align-items-center"
          to="/"
          onClick={closeNavbar}
        >
          <span className="me-2">⚖️</span> AdvokatApp
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNavbar}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isNavbarOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  className={`nav-link px-3 py-2 mx-1 rounded-pill d-flex align-items-center ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                  to={item.path}
                  onClick={closeNavbar}
                >
                  <span className="nav-icon me-2">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                </Link>
              </li>
            ))}

            {user ? (
              <>
                <li className="nav-item d-flex align-items-center ms-3">
                  <span className="text-light">
                    👋 Halo,{" "}
                    <Link
                      to="/profile"
                      className="text-light text-decoration-underline"
                      onClick={closeNavbar}
                    >
                      {user.username}
                    </Link>
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-sm btn-danger ms-3"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link
                  className=" ms-2 d-flex align-items-center justify-content-center"
                  to="/login"
                  onClick={closeNavbar}
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                >
                  <FiLogOut size={20} />
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
