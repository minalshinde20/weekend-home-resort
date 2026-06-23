import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';
import home from "../Images/home.jpg";
import home2 from "../Images/home2.jpg";


import plot1 from "../Images/plot1.png";
import plot2 from "../Images/plot2.png";
import plot3 from "../Images/plot3.png";


const FEATURES = [
  { image: home, text: 'Near Rajgad & Torna Forts' },
  { image: home, text: 'Pollution-Free Nature' },
  { image: home, text: 'Road Connectivity' },
  { image: home, text: 'Water Supply' },
  { image: home, text: 'Electricity' },
  { image: home, text: 'High Investment Returns' },
];

const PLOTS = [
  {
    image: plot1,
    badge: 'Best Seller',
    title: 'Farmhouse Retreat Plot',
    loc: 'Near Torna Fort, Pune',
    area: '1200',
    facing: 'East',
    type: 'Farmhouse',
    price: '₹ 8.5 Lac',
    unit: 'onwards',
  },
  {
    image: plot2,
    badge: 'Panoramic View',
    title: 'Hilltop Weekend Escape',
    loc: 'Near Rajgad Fort, Pune',
    area: '1500',
    facing: 'North',
    type: 'Weekend Home',
    price: '₹ 11 Lac',
    unit: 'onwards',
  },
  {
    image: plot3,
    badge: 'Investment Pick',
    title: 'Valley View Corner Plot',
    loc: 'Rajgad-Torna Belt, Pune',
    area: '2000',
    facing: 'West',
    type: 'Investment',
    price: '₹ 14 Lac',
    unit: 'onwards',
  },
];


const AMENITIES = [
  { icon: '🛣️', title: 'Road Connectivity', desc: 'Wide internal roads with smooth tarmat surface.' },
  { icon: '💧', title: 'Water Supply', desc: 'Borewell & pipeline water access for each plot.' },
  { icon: '⚡', title: 'Electricity', desc: 'Underground power lines to every plot.' },
  { icon: '🚪', title: 'Gated Entry', desc: 'Secured compound with CCTV surveillance.' },
  { icon: '🌳', title: 'Plantation Plan', desc: 'Tree plantation & landscaping across the project.' },
  { icon: '🏕️', title: 'Open Spaces', desc: 'Parks, open lawns & community gathering zones.' },
  { icon: '🏔️', title: 'Scenic Viewpoints', desc: 'Designated scenic spots of Sahyadri range.' },
  { icon: '🔒', title: '24/7 Security', desc: 'Round-the-clock security patrol & monitoring.' },
];

const WHYUS = [
  { title: 'Prime Location', desc: 'Strategically located near two of Maharashtra\'s most iconic historical forts, with growing tourism footfall year-round.' },
  { title: 'Clear Legal Title', desc: 'All plots have clear NA (Non-Agricultural) conversion and RERA registration, ensuring complete peace of mind.' },
  { title: 'Appreciation Potential', desc: 'The Rajgad-Torna belt has seen 40% appreciation in 3 years. Early investors stand to benefit immensely.' },
  { title: 'Trusted Developer', desc: 'With hundreds of satisfied buyers across Pune district, Weekend Home Resort has earned a reputation for integrity and quality.' },
];

const TESTIMONIALS = [
  { text: 'I visited the site and was blown away by the natural beauty. The plots are well-planned and the team was transparent about every detail. Bought one instantly!', name: 'Rahul Deshmukh', loc: 'Pune', init: 'RD' },
  { text: 'Finally found the weekend escape I was dreaming of. The location near Torna Fort is breathtaking. Weekend Home Resort made the entire process smooth and stress-free.', name: 'Sunita Patil', loc: 'Satara', init: 'SP' },
  { text: 'As an investor, the appreciation potential here is excellent. Infrastructure is in place and the surroundings are serene. Highly recommend to anyone looking for a nature retreat.', name: 'Vikram Joshi', loc: 'Mumbai', init: 'VJ' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-shapes">
          <svg className="hero-mountain" viewBox="0 0 1440 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 300 L200 100 L350 200 L500 60 L680 250 L850 80 L1020 200 L1200 40 L1440 180 L1440 300 Z" fill="rgba(255,255,255,0.04)"/>
            <path d="M0 300 L300 160 L480 240 L650 110 L820 260 L1000 120 L1180 220 L1440 130 L1440 300 Z" fill="rgba(255,255,255,0.04)"/>
          </svg>
        </div>
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Near Rajgad &amp; Torna Fort · Pune District
            </div>
            <span className="hero-script">स्वप्नातील</span>
            <h1 className="hero-title">Farmhouse<br/>Now Reality!</h1>
            <p className="hero-desc">
              Own your dream farmhouse plot amidst the lush Sahyadri hills, close to the majestic
              Rajgad and Torna Forts. A serene escape from the city — just minutes from Pune.
            </p>
            <div className="hero-actions">
              <Link to="/plots" className="btn btn-primary">Explore Plots →</Link>
              <Link to="/contact" className="btn btn-outline">Book Site Visit</Link>
            </div>
            <div className="hero-stats">
              <div>
                <span className="hero-stat-num">200+</span>
                <span className="hero-stat-label">Happy Families</span>
              </div>
              <div>
                <span className="hero-stat-num">40%</span>
                <span className="hero-stat-label">Appreciation in 3 Yrs</span>
              </div>
              <div>
                <span className="hero-stat-num">1 Hr</span>
                <span className="hero-stat-label">From Pune City</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-main">
              <div style={{ textAlign: 'center' }}>
  <img
    src={home}
    alt="Weekend Home Resort"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }}
  />                <div style={{ fontSize: '2rem', opacity: 0.5, marginTop: 8 }}>🌿 🏔️ 🌄</div>
              </div>
              <div className="hero-floating-tag">
                <span className="hero-ft-icon">📍</span>
                <div>
                  <div className="hero-ft-label">Project Location</div>
                  <div className="hero-ft-value">Rajgad-Torna Belt, Pune</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES STRIP */}
      <div className="features-strip">
  <div className="features-strip-inner">
    {FEATURES.map((f, i) => (
      <div key={i} className="feature-chip">
        <img
          src={f.image}
          alt={f.text}
          className="feature-chip-icon"
        />
        <span className="feature-chip-text">{f.text}</span>
      </div>
    ))}
  </div>
</div>

     
    {/* ABOUT INTRO */}
<section className="section" style={{ background: "var(--white)" }}>
  <div className="container">
    <div className="about-grid">

      {/* Left Side Images */}
      <div className="about-img-stack">

        <div className="about-img-main">
          <img
            src={home2}
            alt="Weekend Home Resort"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "20px",
            }}
          />
        </div>

        <div
          className="about-img-accent"
          style={{
            overflow: "hidden",
            padding: 0,
          }}
        >
         
        </div>

      </div>

      {/* Right Side Content */}
      <div className="about-text">
        <span className="section-tag">About Weekend Home Resort</span>

        <h2 className="section-title">
          Your Private Retreat in the Heart of Sahyadri
        </h2>

        <p>
          Weekend Home Resort is a premium plotted development situated in the
          breathtaking landscape near Rajgad and Torna Forts in Pune district.
          Designed for those who seek peace, nature, and a smart investment
          rolled into one.
        </p>

        <p>
          Whether you dream of a farmhouse, a weekend getaway, or a long-term
          investment in a high-growth zone, our plots offer the perfect
          opportunity — with full infrastructure already in place.
        </p>

        <div className="about-highlights">
          {[
            "RERA Registered",
            "NA Converted Land",
            "All Utilities Ready",
            "Peaceful Location",
            "Clear Legal Title",
            "24/7 Security",
          ].map((h) => (
            <div key={h} className="about-hl">
              <div className="about-hl-check">✓</div>
              <span>{h}</span>
            </div>
          ))}
        </div>

        <Link to="/about" className="btn btn-green">
          Learn More About Us →
        </Link>
      </div>

    </div>
  </div>
</section>

   {/* PLOTS */}
<section className="section plots-section">
  <div className="container">
    <div className="text-center">
      <span className="section-tag">Available Plots</span>
      <h2 className="section-title">Find Your Perfect Plot</h2>
      <p className="section-subtitle">
        Choose from a range of carefully planned plots offering stunning views,
        full infrastructure, and legal clarity.
      </p>
    </div>

    <div className="plots-grid">
      {PLOTS.map((p, i) => (
        <div key={i} className="plot-card">

          {/* Plot Image */}
          <div className="plot-card-thumb">
            <img
              src={p.image}
              alt={p.title}
              className="plot-image"
            />
            <span className="plot-badge">{p.badge}</span>
          </div>

          {/* Plot Details */}
          <div className="plot-card-body">
            <h3 className="plot-card-title">{p.title}</h3>

            <div className="plot-card-loc">
              📍 {p.loc}
            </div>

            <div className="plot-specs">
              <div className="plot-spec">
                <span className="plot-spec-val">{p.area} sq.ft</span>
                <span className="plot-spec-lbl">Area</span>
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

            <div className="plot-price">
              {p.price} <span>/ {p.unit}</span>
            </div>

            <Link
              to="/contact"
              className="btn btn-green"
              style={{
                width: "100%",
                justifyContent: "center",
              }}
            >
              Enquire Now
            </Link>
          </div>

        </div>
      ))}
    </div>

    <div className="text-center" style={{ marginTop: "40px" }}>
      <Link to="/plots" className="btn btn-primary">
        View All Plots →
      </Link>
    </div>
  </div>
</section>

      {/* AMENITIES */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="text-center">
            <span className="section-tag">World-Class Amenities</span>
            <h2 className="section-title">Everything You Need, Already In Place</h2>
            <p className="section-subtitle">
              Weekend Home Resort comes pre-developed with all essential infrastructure so you can build your dream immediately.
            </p>
          </div>
          <div className="amenities-grid">
            {AMENITIES.map((a, i) => (
              <div key={i} className="amenity-card">
                <div className="amenity-icon">{a.icon}</div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section whyus-section">
        <div className="container">
          <div className="whyus-grid">
            <div>
              <span className="section-tag" style={{ color: 'var(--gold)' }}>Why Choose Us</span>
              <h2 className="section-title" style={{ color: 'var(--white)', marginBottom: 36 }}>
                The Smart Choice for Your Dream Retreat
              </h2>
              <div className="whyus-list">
                {WHYUS.map((w, i) => (
                  <div key={i} className="whyus-item">
                    <span className="whyus-num">{String(i + 1).padStart(2, '0')}</span>
                    <div className="whyus-item-text">
                      <h4>{w.title}</h4>
                      <p>{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="whyus-visual">
              <div className="whyus-big-text">Weekend<br/>Home<br/>Resort</div>
              <p className="whyus-tagline">
                "Nestled amidst the Sahyadri hills, where history meets nature and your dream becomes home."
              </p>
              <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Link to="/contact" className="btn btn-primary" style={{ justifyContent: 'center' }}>📞 Call: 7350000249</Link>
                <Link to="/plots" className="btn btn-outline" style={{ justifyContent: 'center' }}>Browse Plots</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section location-section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Location Advantage</span>
            <h2 className="section-title">Strategically Located, Easily Accessible</h2>
            <p className="section-subtitle">Close to nature, close to history — and closer to Pune than you think.</p>
          </div>
          <div className="location-grid">
            <div className="location-map-box">
              <iframe
                className="location-map-embed"
                title="Weekend Home Resort Location"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60496.09234321654!2d73.69!3d18.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1680000000000"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: '100%', height: '100%', border: 0 }}
              />
            </div>
            <div className="location-info">
              <h3>Nearby Landmarks &amp; Distances</h3>
              {[
                { icon: '🏰', name: 'Rajgad Fort', desc: 'Just 5 min drive — one of Maharashtra\'s most visited historical forts' },
                { icon: '🏯', name: 'Torna Fort', desc: '10 min drive — the first fort captured by Chhatrapati Shivaji Maharaj' },
                { icon: '🏙️', name: 'Pune City', desc: 'Approx. 55 km — about 1 hour drive via Nasrapur' },
                { icon: '✈️', name: 'Pune Airport', desc: 'Approx. 65 km — convenient for outstation buyers' },
                { icon: '🛒', name: 'Velhe Market', desc: 'Nearest market town with daily essentials, hospitals & schools' },
              ].map((l, i) => (
                <div key={i} className="location-point">
                  <span className="loc-icon">{l.icon}</span>
                  <div>
                    <div className="loc-name">{l.name}</div>
                    <div className="loc-desc">{l.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Happy Buyers</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Join 200+ families who chose Weekend Home Resort for their dream retreat.</p>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.init}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-loc">📍 {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <span className="section-tag" style={{ color: 'rgba(44,26,14,0.6)' }}>Limited Plots Available</span>
          <h2>Book Your Site Visit Today —<br/>It's Free!</h2>
          <p>Walk the land, breathe the air, and feel the magic for yourself. Our team will guide you personally.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-green">📅 Schedule Visit</Link>
            <a href="tel:7350000249" className="btn" style={{ background: 'var(--earth)', color: 'var(--white)' }}>
              📞 Call 7350000249
            </a>
          </div>
        </div>
      </section>
    </>
  );
}