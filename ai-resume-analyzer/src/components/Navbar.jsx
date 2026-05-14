import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import {
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUpload,
  FaChartBar,
} from "react-icons/fa";

import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

import "../styles/Navbar.css";

function Navbar() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();

    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="logo">
      AI Resume Analyzer
      </Link>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {user && (
          <>
            <Link to="/dashboard">
              <FaChartBar /> Dashboard
            </Link>

            <Link to="/upload">
              <FaUpload /> Upload
            </Link>

            <button className="theme-btn" onClick={toggleTheme}>
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;