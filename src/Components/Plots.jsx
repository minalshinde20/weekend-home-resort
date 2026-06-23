import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';

const ALL_PLOTS = [
  { icon: '🌾', badge: 'Best Seller', title: 'Farmhouse Retreat Plot', loc: 'Near Torna Fort', area: '1200', facing: 'East', type: 'Farmhouse', price: '₹ 8.5 Lac', status: 'Available', category: 'farmhouse' },
  { icon: '🌄', badge: 'Panoramic View', title: 'Hilltop Weekend Escape', loc: 'Near Rajgad Fort', area: '1500', facing: 'North', type: 'Weekend Home', price: '₹ 11 Lac', status: 'Available', category: 'weekend' },
  { icon: '🏡', badge: 'Investment Pick', title: 'Valley View Corner Plot', loc: 'Rajgad-Torna Belt', area: '2000', facing: 'West', type: 'Investment', price: '₹ 14 Lac', status: 'Available', category: 'investment' },
  { icon: '🌳', badge: 'Nature Front', title: 'Forest Edge Farmhouse Plot', loc: 'Near Torna Fort', area: '1800', facing: 'South', type: 'Farmhouse', price: '₹ 12 Lac', status: 'Available', category: 'farmhouse' },
  { icon: '🏕️', badge: 'Corner Plot', title: 'Sunrise Corner Plot', loc: 'Near Rajgad Fort', area: '1350', facing: 'East', type: 'Weekend Home', price: '₹ 9.5 Lac', status: 'Booked', category: 'weekend' },
  { icon: '⛰️', badge: 'Fort View', title: 'Heritage Vista Plot', loc: 'Rajgad-Torna Belt', area: '2500', facing: 'North', type: 'Investment', price: '₹ 18 Lac', status: 'Available', category: 'investment' },
];

const FILTERS = [
  { key: 'all', label: 'All Plots' },
  { key: 'farmhouse', label: 'Farmhouse' },
  { key: 'weekend', label: 'Weekend Home' },
  { key: 'investment', label: 'Investment' },
];

export default function Plots() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? ALL_PLOTS : ALL_PLOTS.filter(p => p.category === filter);

  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="section-tag">Our Inventory</span>
          <h1>Available Plots</h1>
          <p className="breadcrumb"><Link to="/">Home</Link> &rsaquo; <span>Plots</span></p>
        </div>
      </section>

      <section className="section plots-section">
        <div className="container">
          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 40, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`btn ${filter === f.key ? 'btn-green' : 'btn-outline'}`}
                style={filter !== f.key ? { color: 'var(--green-deep)', borderColor: 'var(--green-deep)', background: 'transparent' } : {}}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="plots-grid">
            {filtered.map((p, i) => (
              <div key={i} className="plot-card">
                <div className="plot-card-thumb" style={p.status === 'Booked' ? { filter: 'grayscale(0.6)' } : {}}>
                  <span>{p.icon}</span>
                  <span className="plot-badge" style={p.status === 'Booked' ? { background: '#888' } : {}}>
                    {p.status === 'Booked' ? 'Sold Out' : p.badge}
                  </span>
                </div>
                <div className="plot-card-body">
                  <h3 className="plot-card-title">{p.title}</h3>
                  <div className="plot-card-loc">📍 {p.loc}, Pune</div>
                  <div className="plot-specs">
                    <div className="plot-spec">
                      <span className="plot-spec-val">{p.area}</span>
                      <span className="plot-spec-lbl">sq.ft</span>
                    </div>
                    <div className="plot-spec">
                      <span className="plot-spec-val">{p.facing}</span>
                      <span className="plot-spec-lbl">Facing</span>
                    </div>
                    <div className="plot-spec">
                      <span className="plot-spec-val">{p.type}</span>
                      <span className="plot-spec-lbl">Type</span>
                    </div>
                  </div>
                  <div className="plot-price">{p.price} <span>/ onwards</span></div>
                  {p.status === 'Available' ? (
                    <Link to="/contact" className="btn btn-green" style={{ width: '100%', justifyContent: 'center' }}>
                      Enquire Now
                    </Link>
                  ) : (
                    <div className="btn" style={{ width: '100%', justifyContent: 'center', background: '#ddd', color: '#888', cursor: 'not-allowed' }}>
                      Not Available
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div style={{
            marginTop: 56,
            background: 'var(--green-deep)',
            borderRadius: 'var(--radius-lg)',
            padding: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 28,
            color: 'rgba(255,255,255,0.8)',
          }}>
            <div>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>📋</div>
              <h4 style={{ color: 'var(--gold)', fontFamily: 'var(--font-serif)', marginBottom: 8 }}>Booking Process</h4>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>Select plot → Pay token amount → Documentation → Registration</p>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>🏛️</div>
              <h4 style={{ color: 'var(--gold)', fontFamily: 'var(--font-serif)', marginBottom: 8 }}>Legal Assurance</h4>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>RERA registered, NA converted, clear title with all approvals in place.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>💳</div>
              <h4 style={{ color: 'var(--gold)', fontFamily: 'var(--font-serif)', marginBottom: 8 }}>Payment Options</h4>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>Easy EMI options available. Home loan assistance provided.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>📞</div>
              <h4 style={{ color: 'var(--gold)', fontFamily: 'var(--font-serif)', marginBottom: 8 }}>Need Help?</h4>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>Call us at <strong style={{ color: 'var(--gold)' }}>7350000249</strong> for personal guidance.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}