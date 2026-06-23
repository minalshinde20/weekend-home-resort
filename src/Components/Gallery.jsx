import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";

import img1 from "../Images/gallery1.jpeg";
import img2 from "../Images/gallery2.jpg";
import img3 from "../Images/gallery3.jpg";
import img4 from "../Images/gallery4.jpg";
import img5 from "../Images/gallery5.jpg";
import img6 from "../Images/gallery6.jpg";
import img7 from "../Images/gallery7.jpg";
import img8 from "../Images/gallery8.jpg";
import img9 from "../Images/gallery9.jpg";
import img10 from "../Images/gallery10.jpg";
import img11 from "../Images/gallery11.jpg";
import img12 from "../Images/gallery11.jpg";

const GALLERY_ITEMS = [
  { image: img1, caption: "Panoramic Sahyadri Views" },
  { image: img2, caption: "Sunrise at the Project" },
  { image: img3, caption: "Sample Farmhouse Design" },
  { image: img4, caption: "Internal Roads" },
  { image: img5, caption: "Torna Fort Nearby" },
  { image: img6, caption: "Lush Green Environment" },
  { image: img7, caption: "Rajgad Fort View" },
  { image: img8, caption: "Evening Golden Hour" },
  { image: img9, caption: "Open Spaces & Parks" },
  { image: img10, caption: "Tree Plantation Drive" },
  { image: img11, caption: "Water Infrastructure" },
  { image: img12, caption: "Biodiversity & Wildlife" },
];

export default function Gallery() {
  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="section-tag">Visual Tour</span>
          <h1>Photo Gallery</h1>
          <p className="breadcrumb">
            <Link to="/">Home</Link> &rsaquo; <span>Gallery</span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">See the Beauty</span>
            <h2 className="section-title">
              A Glimpse of Weekend Home Resort
            </h2>
            <p className="section-subtitle">
              Discover the natural beauty, infrastructure, and serenity that
              awaits you at Weekend Home Resort.
            </p>
          </div>

          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <div key={index} className="gallery-item">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="gallery-img"
                />

                <div className="gallery-item-overlay">
                  <span className="gallery-item-cap">
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "64px",
              background: "var(--green-deep)",
              borderRadius: "var(--radius-lg)",
              padding: "60px 40px",
              textAlign: "center",
              color: "var(--white)",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                marginBottom: "12px",
              }}
            >
              Video Tour Coming Soon
            </h3>

            <p
              style={{
                color: "rgba(255,255,255,0.65)",
                maxWidth: "480px",
                margin: "0 auto 24px",
                lineHeight: "1.7",
              }}
            >
              A full video walkthrough of the project, drone footage, and
              testimonial videos will be available shortly.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Get Notified
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>See It in Person — It's Even Better!</h2>
          <p>
            Photos can only show so much. Visit the site and experience the
            Sahyadri magic firsthand.
          </p>

          <Link to="/contact" className="btn btn-green">
            Book Site Visit
          </Link>
        </div>
      </section>
    </>
  );
}