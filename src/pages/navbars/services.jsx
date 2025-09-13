// Services.jsx
import React from "react";
import "./Services.css";

function Services() {
  return (
    <section className="services">
      {/* HERO */}
      <div className="services__hero">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Villa"
        />
        <div className="services__heroText">
          <h1>White-Glove Real-Estate Services</h1>
          <p>
            From first sketch to key hand-over — we craft, curate and care for
            the world's most coveted homes.
          </p>
        </div>
      </div>

      <div className="services__wrap">
        {/* INTRO */}
        <div className="services__intro">
          <h2>Everything under one roof</h2>
          <p>
            Our in-house team of architects, designers, legal experts and
            concierge professionals deliver a seamless, end-to-end experience
            matched to the world's most discerning buyers.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="services__grid">
          {/* 1 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Bespoke Architecture</h3>
            <p>
              Award-winning architects translate your lifestyle into sculpted
              spaces — from cliff-edge villas to sky-high penthouses.
            </p>
            <ul>
              <li>Concept & schematic design</li>
              <li>3-D photorealistic walkthroughs</li>
              <li>Planning permission management</li>
            </ul>
          </article>

          {/* 2 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Interior Curation</h3>
            <p>
              Our stylists source rare materials, vintage pieces and custom
              furniture to create interiors featured in Architectural Digest.
            </p>
            <ul>
              <li>Material & finish library</li>
              <li>Furniture & art procurement</li>
              <li>Lighting & smart-home scenography</li>
            </ul>
          </article>

          {/* 3 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Off-Market Acquisition</h3>
            <p>
              Access silent listings, pocket sales and legacy properties never
              advertised publicly.
            </p>
            <ul>
              <li>Global network of agents</li>
              <li>Discretion & NDA protocols</li>
              <li>Price negotiation & lock-out agreements</li>
            </ul>
          </article>

          {/* 4 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Legal & Tax Structuring</h3>
            <p>
              We optimise ownership through trusts, SPVs and golden-visa
              pathways while ensuring full regulatory compliance.
            </p>
            <ul>
              <li>Cross-border due-diligence</li>
              <li>Trust & foundation set-up</li>
              <li>Annual tax filings & accounting</li>
            </ul>
          </article>

          {/* 5 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Construction Management</h3>
            <p>
              Turn-key delivery on time and on budget — with weekly drone
              reports and white-glove site visits.
            </p>
            <ul>
              <li>Tender & contractor selection</li>
              <li>Cost-control & milestone payments</li>
              <li>Snagging & hand-over protocols</li>
            </ul>
          </article>

          {/* 6 */}
          <article className="service__card">
            <div className="service__icon" />
            <h3>Concierge & Management</h3>
            <p>
              24/7 lifestyle management, property maintenance and rental
              optimisation when you're not in residence.
            </p>
            <ul>
              <li>House-keeping & gardening</li>
              <li>Yacht & aviation charter</li>
              <li>Rental marketing & guest vetting</li>
            </ul>
          </article>
        </div>

        {/* PROCESS */}
        <div className="services__process">
          <h2>Our Process</h2>
          <div className="process__steps">
            <div className="step">
              <span>01</span>
              <h4>Discovery Call</h4>
              <p>Understanding your lifestyle, timeline and investment goals.</p>
            </div>
            <div className="step">
              <span>02</span>
              <h4>Strategy & Search</h4>
              <p>Off-market sourcing, feasibility and financial modelling.</p>
            </div>
            <div className="step">
              <span>03</span>
              <h4>Design & Build</h4>
              <p>Architecture, interiors and project management.</p>
            </div>
            <div className="step">
              <span>04</span>
              <h4>Delivery & Beyond</h4>
              <p>Hand-over, concierge set-up and lifetime after-care.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="services__cta">
          <h3>Ready to experience effortless luxury?</h3>
          <button className="services__btn">Book Private Consultation</button>
        </div>
      </div>
    </section>
  );
}

export default Services;