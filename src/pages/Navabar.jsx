import React, { useState } from 'react';
import '../styles/Navbar.css';
import { FaBars, FaTimes } from 'react-icons/fa'; // Importing icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbarmain">
      <h1>NOVITAS'25</h1>

      {/* Hamburger Icon for Small Screens */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation Links */}
      <span className={`routerhold ${menuOpen ? 'active' : ''}`}>
        <a href="#">Home</a>
        <a href="#">Events</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <button>Register</button>
      </span>
    </nav>
  );
};

export default Navbar;
