import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="script-part">Weekend</span>
          <span className="serif-part">Home Resort</span>
          <p>
            Your dream farmhouse plot awaits near the majestic Rajgad &amp; Torna Forts.
            Own a piece of nature's paradise, just minutes from Pune.
          </p>
          <div className="footer-social">
            <div className="social-btn" title="Facebook">f</div>
            <div className="social-btn" title="Instagram">in</div>
            <div className="social-btn" title="WhatsApp">W</div>
            <div className="social-btn" title="YouTube">▶</div>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/plots">Available Plots</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Plot Types</h4>
          <ul>
            <li><Link to="/plots">Farmhouse Plots</Link></li>
            <li><Link to="/plots">Weekend Retreat Plots</Link></li>
            <li><Link to="/plots">Investment Plots</Link></li>
            <li><Link to="/plots">Corner Plots</Link></li>
            <li><Link to="/plots">Panoramic View Plots</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <div className="footer-contact-item">
            <span>📞</span>
            <span>7350000249</span>
          </div>
          <div className="footer-contact-item">
            <span>📍</span>
            <span>Near Rajgad &amp; Torna Fort Region, Pune District</span>
          </div>
          <div className="footer-contact-item">
            <span>🕐</span>
            <span>Mon–Sat: 9 AM – 6 PM</span>
          </div>
          <div className="footer-contact-item">
            <span>✉️</span>
            <span>info@weekendhomeresort.in</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Weekend Home Resort. All rights reserved.</p>
        <p>Designed with ❤️ for your dream retreat</p>
      </div>
    </footer>
  );
}