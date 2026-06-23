import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';

const INFRA = [
  { icon: '🛣️', title: 'Wide Internal Roads', desc: 'Well-planned tarmat roads connecting every plot for easy vehicle access year-round.' },
  { icon: '💧', title: 'Water Supply', desc: 'Borewell with overhead tank ensuring uninterrupted water supply to all plots.' },
  { icon: '⚡', title: 'Electricity', desc: 'Underground power cables with transformer capacity planned for all plots.' },
  { icon: '🚪', title: 'Gated Entrance', desc: 'Secured entry gate with CCTV cameras and security guard at all times.' },
  { icon: '🌳', title: 'Tree Plantation', desc: 'Hundreds of trees planted across the project for a lush, green environment.' },
  { icon: '🏕️', title: 'Open Spaces & Parks', desc: 'Community gathering zones, parks, and open lawns for recreation.' },
];

const NATURE = [
  { icon: '🏔️', title: 'Sahyadri Viewpoints', desc: 'Designated scenic spots to enjoy unobstructed views of the Western Ghats.' },
  { icon: '🌅', title: 'Sunrise & Sunset Views', desc: 'Carefully oriented plots to maximize golden hour views.' },
  { icon: '🐦', title: 'Bird-Watching Zones', desc: 'The area is home to dozens of bird species, perfect for nature lovers.' },
  { icon: '🌿', title: 'Pollution-Free Air', desc: 'Far from city pollution — breathe clean, fresh mountain air every day.' },
  { icon: '🏰', title: 'Historical Heritage', desc: 'Steps away from Rajgad and Torna Forts — live amidst history.' },
  { icon: '🚶', title: 'Trekking Trails', desc: 'Easy access to popular trekking routes through the Sahyadri foothills.' },
];

export default function Amenities() {
  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="section-tag">What We Offer</span>
          <h1>Amenities & Features</h1>
          <p className="breadcrumb"><Link to="/">Home</Link> &rsaquo; <span>Amenities</span></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Infrastructure</span>
            <h2 className="section-title">Everything Ready — You Just Build</h2>
            <p className="section-subtitle">
              Unlike many plotted developments, Weekend Home Resort comes fully developed with core infrastructure,
              so you don't have to wait or worry.
            </p>
          </div>
          <div className="amenities-grid">
            {INFRA.map((a, i) => (
              <div key={i} className="amenity-card">
                <div className="amenity-icon">{a.icon}</div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Natural Advantages</span>
            <h2 className="section-title">Nature's Gifts, Right at Your Doorstep</h2>
            <p className="section-subtitle">
              Weekend Home Resort isn't just a real estate project — it's a lifestyle destination surrounded by
              Maharashtra's most spectacular natural and historical treasures.
            </p>
          </div>
          <div className="amenities-grid">
            {NATURE.map((a, i) => (
              <div key={i} className="amenity-card">
                <div className="amenity-icon">{a.icon}</div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Plan Visual */}
      <section className="section whyus-section">
        <div className="container text-center">
          <span className="section-tag" style={{ color: 'var(--gold)' }}>Future Plans</span>
          <h2 className="section-title" style={{ color: 'var(--white)', marginBottom: 16 }}>Upcoming Amenities</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 560, margin: '0 auto 48px', lineHeight: 1.8 }}>
            As the community grows, we plan to add shared facilities to make Weekend Home Resort a complete destination resort.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
            {[
              { icon: '🏊', label: 'Community Pool' },
              { icon: '🧘', label: 'Yoga & Wellness Center' },
              { icon: '🍽️', label: 'Farm-to-Table Café' },
              { icon: '🏏', label: 'Sports Ground' },
              { icon: '🎭', label: 'Community Hall' },
              { icon: '🚗', label: 'EV Charging Points' },
            ].map((f, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 'var(--radius)',
                padding: '24px 16px',
                color: 'var(--white)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{f.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gold)', marginTop: 4 }}>Coming Soon</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Experience It Yourself</h2>
          <p>Book a free site visit and walk through the property with our expert team.</p>
          <Link to="/contact" className="btn btn-green">Book Free Site Visit</Link>
        </div>
      </section>
    </>
  );
}