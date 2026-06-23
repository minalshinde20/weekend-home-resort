import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="section-tag">Our Story</span>
          <h1>About Weekend Home Resort</h1>
          <p className="breadcrumb"><Link to="/">Home</Link> &rsaquo; <span>About Us</span></p>
        </div>
      </section>

      {/* MISSION */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Our Mission</span>
            <h2 className="section-title">Built on a Vision of Better Living</h2>
            <p className="section-subtitle">
              We believe everyone deserves a slice of nature. Weekend Home Resort was born from a simple
              idea: make peaceful, nature-connected living accessible and affordable.
            </p>
          </div>
          <div className="mission-grid">
            {[
              { icon: '🌿', title: 'Our Vision', text: 'To create a thriving community of families who enjoy weekend escapes, sustainable farmhouses, and long-term value in the heart of Sahyadri.' },
              { icon: '🤝', title: 'Our Promise', text: 'Complete transparency in every transaction — legal clarity, fair pricing, and honest communication throughout your buying journey.' },
              { icon: '🏡', title: 'Our Impact', text: '200+ plots sold, hundreds of families empowered, and a growing community that celebrates nature, heritage, and peace of mind.' },
            ].map((m, i) => (
              <div key={i} className="mission-card">
                <div className="mission-icon">{m.icon}</div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img-stack">
              <div className="about-img-main">🌄</div>
              <div className="about-img-accent">
                <span className="about-img-accent-num">5+</span>
                <span className="about-img-accent-lbl">Years of Trust</span>
              </div>
            </div>
            <div className="about-text">
              <span className="section-tag">Our Journey</span>
              <h2 className="section-title">From a Dream to 200+ Happy Families</h2>
              <p>
                Weekend Home Resort started with a simple belief: the land around Rajgad and Torna Forts
                is among Maharashtra's most beautiful, historically rich, and underappreciated regions.
                We saw an opportunity to share this beauty with families looking for a peaceful escape.
              </p>
              <p>
                Since our founding, we have developed multiple phases of plotted layouts, each with
                full infrastructure — roads, water, electricity, security, and lush plantation — so
                buyers can build their farmhouses without delay.
              </p>
              <p>
                Today, Weekend Home Resort is trusted by professionals, investors, and families
                from Pune, Mumbai, and beyond who value nature, history, and quality of life.
              </p>
              <div className="about-highlights">
                {['RERA Registered', 'NA Converted Plots', 'Clear Legal Titles', '200+ Buyers', 'Full Infrastructure', 'Expert Guidance'].map(h => (
                  <div key={h} className="about-hl">
                    <div className="about-hl-check">✓</div>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Our Team</span>
            <h2 className="section-title">Meet the People Behind Your Dream</h2>
            <p className="section-subtitle">A dedicated team of real estate professionals, site managers, and customer success experts.</p>
          </div>
          <div className="team-grid">
            {[
              { init: 'RK', name: 'Rajendra Kulkarni', role: 'Founder & Managing Director' },
              { init: 'PM', name: 'Priya Mane', role: 'Head of Sales & Customer Relations' },
              { init: 'SP', name: 'Suresh Patil', role: 'Legal & Documentation Head' },
              { init: 'AT', name: 'Anita Thorat', role: 'Site Development Manager' },
            ].map((t, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{t.init}</div>
                <h4>{t.name}</h4>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2>Want to Know More?</h2>
          <p>Visit our site personally and experience the beauty of Weekend Home Resort firsthand.</p>
          <Link to="/contact" className="btn btn-green">Contact Us Today</Link>
        </div>
      </section>
    </>
  );
}