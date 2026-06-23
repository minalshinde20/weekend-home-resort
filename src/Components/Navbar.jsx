import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/plots', label: 'Plots' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="nav-logo">
            <svg className="nav-house-icon" viewBox="0 0 36 36" fill="none">
              <path d="M18 4L3 16h4v14h8v-8h6v8h8V16h4L18 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <rect x="14" y="20" width="3" height="3" fill="currentColor" opacity="0.6"/>
              <rect x="19" y="20" width="3" height="3" fill="currentColor" opacity="0.6"/>
              <rect x="14" y="24" width="3" height="3" fill="currentColor" opacity="0.6"/>
              <rect x="19" y="24" width="3" height="3" fill="currentColor" opacity="0.6"/>
            </svg>
            <div className="nav-logo-text">
              <span className="script-part">Weekend</span>
              <span className="serif-part">Home Resort</span>
            </div>
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} className={location.pathname === l.to ? 'active' : ''}>
                {l.label}
              </Link>
            ))}
          </div>

          <Link to="/contact" className="btn btn-primary nav-cta" style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
            Book Site Visit
          </Link>

          <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(l => (
          <Link key={l.to} to={l.to} className={location.pathname === l.to ? 'active' : ''}>
            {l.label}
          </Link>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: 12, justifyContent: 'center' }}>
          Book Site Visit
        </Link>
      </div>
    </>
  );
}