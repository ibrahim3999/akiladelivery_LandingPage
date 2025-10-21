import React from 'react';
import { Link } from 'react-router-dom'; 
import '../CSS/Header.css';
import logo from '../assets/logo.png';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="AKILA DELIVERY" />
      </div>
      <nav className="nav-links">
        <Link to="/">עמוד הבית</Link>
        <Link to="/about">אודות</Link>
        <Link to="/services">השירותים שלנו</Link>
        <Link to="/feq">שאלות ותשובות</Link>
        <Link to="/reviews">המלצות</Link>
        <Link to="/contact">צור קשר</Link>
      </nav>
    </header>
  );
};

export default Header;
