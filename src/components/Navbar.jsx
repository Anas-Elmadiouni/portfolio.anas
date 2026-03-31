import React, { useState } from 'react';

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  const closeMenu = () => {
    setIsActive(false);
  };

  return (
    <header className="navbar">
      <nav className="container">
        <div className="logo">LordAnas.</div>
        <button 
          className={`menu-toggle ${isActive ? 'open' : ''}`} 
          id="menu-toggle" 
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <span style={{ transform: isActive ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
          <span style={{ opacity: isActive ? 0 : 1 }}></span>
          <span style={{ transform: isActive ? 'rotate(-45deg) translate(7px, -7px)' : 'none' }}></span>
        </button>
        <ul className={`nav-links ${isActive ? 'active' : ''}`} id="nav-links">
          <li><a href="#about" className="nav-item" onClick={closeMenu}>À propos</a></li>
          <li><a href="#projects" className="nav-item" onClick={closeMenu}>Projets</a></li>
          <li><a href="#contact" className="nav-item" onClick={closeMenu}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
