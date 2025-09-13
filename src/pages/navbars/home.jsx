import React from "react";
import "./Home.css";
import ProductSeller from "./product";
import Bestsaller from "./bestsaller";
import Footer from "./footer";
import { Link } from "react-router-dom";   // ✅ React Router ka Link

function Home() {
  return (
    <div className="home">
      {/* HERO-SECTION : LUXURY RIGHT-IMAGE / LEFT-TEXT */}
      <section className="hero-lux">
        <div className="hero-lux__grid">
          {/* LEFT : TEXT BLOCK */}
          <div className="hero-lux__text">
            <h1 className="hero-lux__title">Luxury Redefined</h1>
            <p className="hero-lux__subtitle">
              Immerse yourself in timeless elegance crafted for those who expect
              nothing less than perfection.
            </p>

            {/* ✅ Navigate to Explore Page */}
            <Link to="/explore" className="hero-lux__cta">
              Explore Collection
            </Link>
          </div>

          {/* RIGHT : IMAGE BLOCK */}
          <div className="hero-lux__image">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury interior"
            />
          </div>
        </div>
      </section>

      {/* PRESS BAR */}
      <section className="press-bar">
        <div className="press-bar__track">
          <span>Vogue</span>
          <span>Elle</span>
          <span>Forbes</span>
          <span>Harper’s Bazaar</span>
          <span>Architectural Digest</span>
        </div>
      </section>

      {/* Components */}
      <ProductSeller />
      <Bestsaller />
      <Footer />
    </div>
  );
}

export default Home;
