import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Ascencia</div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link
          to="/"
          className={location.pathname === "/" ? "active-link" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "active-link" : ""}
          onClick={() => setMenuOpen(false)}
        >
          About
        </Link>

        <Link
          to="/contact"
          className={location.pathname === "/contact" ? "active-link" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>
      </div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
