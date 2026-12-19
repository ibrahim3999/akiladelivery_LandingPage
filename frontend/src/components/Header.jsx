import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../CSS/Header.css';
import logo from '../assets/logo_new.png';

const TRACKING_URL = 'https://www.lionwheel.com/tracking?key=3jbiuxejXtHwGrZC5JyCMkXp';
const CLIENTS_URL = 'https://members.lionwheel.com/';

const links = [
  { to: '/', label: 'עמוד הבית' },
  { to: '/about', label: 'אודות' },
  { to: '/services', label: 'השירותים שלנו' },
  { to: '/feq', label: 'שאלות ותשובות' },
  { to: '/reviews', label: 'המלצות' },
  { to: '/contact', label: 'צור קשר' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="site-header" dir="rtl">
      <div className="topbar">
        <div className="topbar-info">
          <a href="tel:0502334565">050-2334565</a>
          <a className="topbar-mail" href="mailto:Office@akiladelivery.net">Office@akiladelivery.net</a>
        </div>

        <div className="topbar-actions">
          <a
            className="topbar-btn"
            href={CLIENTS_URL}
            target="_blank"
            rel="noreferrer"
          >
            כניסת לקוחות
          </a>
          <a
            className="topbar-btn"
            href={TRACKING_URL}
            target="_blank"
            rel="noreferrer"
          >
            מעקב משלוח
          </a>
          <a
            className="topbar-wa"
            href="https://wa.me/972502334565"
            target="_blank"
            rel="noreferrer"
          >
            דברו איתנו בוואטסאפ
          </a>
        </div>
      </div>

      <header className="header">
        <Link to="/" className="logo" onClick={close}>
          <img src={logo} alt="אקילה דליברי" />
        </Link>

        <nav id="main-nav" className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={close}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="nav-cta" onClick={close}>קבל הצעת מחיר</Link>
        </nav>

        <Link to="/contact" className="header-cta">קבל הצעת מחיר</Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'סגור תפריט' : 'פתח תפריט'}
          aria-expanded={open}
          aria-controls="main-nav"
        >
          {open ? '✕' : '☰'}
        </button>
      </header>
    </div>
  );
};

export default Header;