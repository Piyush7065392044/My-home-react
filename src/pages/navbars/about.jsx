// About.jsx
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about">
      {/* HERO */}
      <div className="about__hero">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Signature Villa"
        />
        <div className="about__heroText">
          <h1>Building Legacies, Not Just Homes.</h1>
          <p>
            For over two decades we have curated the world's most coveted
            addresses — from private islands to sky-high penthouses — each
            property an icon of design, location and lifestyle.
          </p>
        </div>
      </div>

      <div className="about__wrap">
        {/* STAT BAR */}
        <div className="about__stats">
          <div>
            <span>450+</span>
            <label>Residences Sold</label>
          </div>
          <div>
            <span>28</span>
            <label>Countries Covered</label>
          </div>
          <div>
            <span>$2.6 B</span>
            <label>Total Sales Volume</label>
          </div>
          <div>
            <span>100 %</span>
            <label>Happy Owners</label>
          </div>
        </div>

        {/* INTRO */}
        <div className="about__intro">
          <h2>Every home tells a story. We make it legendary.</h2>
          <div className="about__introGrid">
            <p>
              Our in-house architects, interior stylists and concierge teams
              transform raw land — or heritage shells — into turnkey sanctuaries
              ready for immediate enjoyment.
            </p>
            <p>
              From obtaining off-market permits to sourcing Calacatta Oro marble
              slabs, no detail is too small, no budget too large.
            </p>
          </div>
        </div>

        {/* COLLECTIONS */}
        <h3 className="about__collectionTitle">Explore Our Collections</h3>

        <div className="about__grid">
          {/* 1 Custom Villas */}
          <article className="about__card">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Villa"
            />
            <div className="about__cardBody">
              <div className="about__badge">Signature Series</div>
              <h3>Custom Villas</h3>
              <ul>
                <li>Architect-designed blueprints</li>
                <li>Smart-home ready</li>
                <li>Infinity pools & roof gardens</li>
              </ul>
              <span className="about__price">From $2.8 M</span>
            </div>
          </article>

          {/* 2 Penthouses */}
          <article className="about__card">
            <img
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
              alt="Penthouse"
            />
            <div className="about__cardBody">
              <div className="about__badge">Skyline Collection</div>
              <h3>Penthouses</h3>
              <ul>
                <li>360° city & sea views</li>
                <li>Private elevator lobby</li>
                <li>Panoramic glass walls</li>
              </ul>
              <span className="about__price">From $1.5 M</span>
            </div>
          </article>

          {/* 3 Heritage */}
          <article className="about__card">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGx1eHVyeSUyMGhvdXNlfGVufDB8fDB8fHww"
              alt="Heritage"
            />
            <div className="about__cardBody">
              <div className="about__badge">Heritage Line</div>
              <h3>Restored Mansions</h3>
              <ul>
                <li>17th-19th century facades</li>
                <li>Modern amenities inside</li>
                <li>UNESCO-adjacent districts</li>
              </ul>
              <span className="about__price">From $3.2 M</span>
            </div>
          </article>

          {/* 4 Islands */}
          <article className="about__card">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80"
              alt="Island"
            />
            <div className="about__cardBody">
              <div className="about__badge">Island Estates</div>
              <h3>Private Islands</h3>
              <ul>
                <li>Freehold ownership</li>
                <li>Heli-pad & marina</li>
                <li>Turn-key resort licensing</li>
              </ul>
              <span className="about__price">From $8 M</span>
            </div>
          </article>
        </div>

        {/* FEATURES */}
        <div className="about__features">
          <div className="about__featText">
            <h2>White-glove service, worldwide.</h2>
            <p>
              We partner with leading architects, designers and legal experts
              across 28 countries to guarantee a seamless purchase and ownership
              experience — from first viewing to key hand-over and beyond.
            </p>
            <ul>
              <li>Off-market inventory access</li>
              <li>Legal & tax structuring</li>
              <li>Interior personalisation</li>
              <li>24/7 concierge & property management</li>
            </ul>
          </div>
          <div className="about__featImg">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Service"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="about__cta">
          <h3>Ready to own an icon?</h3>
          <p>Schedule a confidential consultation today.</p>
          <button className="about__btn">Book Appointment</button>
        </div>
      </div>
    </section>
  );
}

export default About;