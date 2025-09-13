import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* ✅ Brand as Home Link */}
       <div
  style={{
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.6rem",
    fontWeight: 300,
    letterSpacing: "2px",
    color: "#c9a961",
    textDecoration: "none",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    borderRight: "1px solid #c9a961",
    paddingRight: "1rem",
    marginRight: "1rem",
  }}
>
  <NavLink
    to="/"
    style={{
      color: "inherit",
      textDecoration: "none",
      transition: "color 0.3s ease",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "#c9a961")}
  >
    My Home
  </NavLink>
</div>

        <button
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen((s) => !s)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          className={`nav-links ${open ? 'open' : ''}`}
          onClick={() => setOpen(false)}
        >
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </div>
    </header>
  );
}
