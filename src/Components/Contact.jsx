import React from "react";
import '../styles.css';

function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Schedule your site visit and own your dream farmhouse plot near
            Rajgad & Torna Fort.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">

            {/* Contact Info */}
            <div className="contact-info">
              <h3>Get In Touch</h3>

              <div className="contact-card">
                <div className="contact-card-icon">📞</div>
                <div>
                  <div className="contact-card-label">Phone Number</div>
                  <div className="contact-card-value">
                    7350000249
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">📍</div>
                <div>
                  <div className="contact-card-label">Location</div>
                  <div className="contact-card-value">
                    Near Rajgad & Torna Fort Region,
                    Pune District
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">🌿</div>
                <div>
                  <div className="contact-card-label">Project Type</div>
                  <div className="contact-card-value">
                    Premium Farmhouse Plots
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">⏰</div>
                <div>
                  <div className="contact-card-label">Site Visit Timing</div>
                  <div className="contact-card-value">
                    9:00 AM - 7:00 PM
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrap">
              <h3>Book Your Site Visit</h3>

              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter Name" />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter Mobile Number" />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter Email" />
                </div>

                <div className="form-group">
                  <label>Interested Plot Size</label>
                  <select>
                    <option>Select Plot Size</option>
                    <option>1000 Sq.ft</option>
                    <option>2000 Sq.ft</option>
                    <option>3000 Sq.ft</option>
                    <option>Custom Requirement</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Write Your Requirement"></textarea>
                </div>

                <button type="submit" className="btn btn-green">
                  Submit Inquiry
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Location & Map */}
      <section className="section location-section">
        <div className="container">

          <span className="section-tag text-center">
            Project Location
          </span>

          <h2 className="section-title text-center">
            Near Rajgad & Torna Fort
          </h2>

          <div className="location-grid">

            <div className="location-map-box">
              <iframe
                className="location-map-embed"
                title="Weekend Home Resort"
                src="https://maps.google.com/maps?q=Rajgad%20Fort%20Pune&t=&z=10&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              />
            </div>

            <div className="location-info">
              <h3>Why This Location?</h3>

              <div className="location-point">
                <div className="loc-icon">🏰</div>
                <div>
                  <div className="loc-name">Rajgad Fort</div>
                  <div className="loc-desc">
                    Historical fort surrounded by scenic mountains.
                  </div>
                </div>
              </div>

              <div className="location-point">
                <div className="loc-icon">🏔️</div>
                <div>
                  <div className="loc-name">Torna Fort</div>
                  <div className="loc-desc">
                    Popular trekking destination with breathtaking views.
                  </div>
                </div>
              </div>

              <div className="location-point">
                <div className="loc-icon">🚗</div>
                <div>
                  <div className="loc-name">Near Pune</div>
                  <div className="loc-desc">
                    Easy connectivity from Pune city.
                  </div>
                </div>
              </div>

              <div className="location-point">
                <div className="loc-icon">🌿</div>
                <div>
                  <div className="loc-name">Natural Environment</div>
                  <div className="loc-desc">
                    Peaceful, pollution-free surroundings.
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;