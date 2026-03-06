// src/Components/ui/navbar.js
import React from 'react';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo Section */}
        <div className="nav-logo">
          GACULA <span className="logo-accent">GAMING LABS</span>
        </div>

        {/* Center Links from Wireframe */}
        <ul className="nav-menu">
          <li><a href="#home" className="nav-item">Home</a></li>
          <li><a href="#shop" className="nav-item">Shop</a></li>
          <li><a href="#blog" className="nav-item">Research</a></li>
          <li><a href="#about" className="nav-item">About</a></li>
          <li><a href="#contact" className="nav-item">Contact</a></li>
        </ul>

        {/* Right Side Icons from Wireframe */}
        <div className="nav-utilities">
          <button className="icon-btn" aria-label="Search">🔍</button>
          <button className="icon-btn" aria-label="Account">👤</button>
          <button className="icon-btn" aria-label="Wishlist">♡</button>
          <div className="cart-wrapper">
            <button className="icon-btn" aria-label="Cart">🛒</button>
            <span className="cart-count">0</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;