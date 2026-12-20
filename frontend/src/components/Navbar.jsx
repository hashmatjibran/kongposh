
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import "../styles/navbar.css";
import logoimage from "../assets/images/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${
        menuOpen ? "menu-open" : ""
      }`}
    >
      <div className="navbar-inner container">

        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src={logoimage}
            alt="Kong Posh Studios"
            className="navbar-logo"
          />
          <span className="navbar-brand-text">
            <strong>KONG POSH</strong>
            <small>STUDIOS</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="/#home" onClick={closeMenu}>HOME</a>
          <a href="/#stories" onClick={closeMenu}>OUR WORK</a>
          <a href="/#about" onClick={closeMenu}>ABOUT</a>
          <a href="/#services" onClick={closeMenu}>SERVICES</a>
          <a href="/#contact" onClick={closeMenu}>CONTACT</a>

          <a
            href="mailto:hello@kongposhstudios.com"
            className="nav-mobile-cta"
            onClick={closeMenu}
          >
            LET'S CREATE <FiArrowUpRight />
          </a>
        </nav>

        <a href="/#contact" className="nav-cta">
          LET'S TALK <FiArrowUpRight />
        </a>

        <button
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
}
