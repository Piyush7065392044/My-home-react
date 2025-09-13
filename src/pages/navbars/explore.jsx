// Explore.jsx
import React from "react";
import "./Explore.css";

function Explore() {
  const properties = [
    {
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      badge: "Signature Series",
      title: "Villa Cielo",
      location: "Lake Como, Italy",
      price: "€ 9,200,000",
      beds: 6,
      baths: 7,
      sqft: 9800,
    },
    {
      img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      badge: "Skyline Collection",
      title: "Penthouse 360",
      location: "Dubai, UAE",
      price: "€ 5,750,000",
      beds: 4,
      baths: 5,
      sqft: 6200,
    },
    {
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhvdXNlfGVufDB8fDB8fHww",
      badge: "Heritage Line",
      title: "Château Margaux",
      location: "Bordeaux, France",
      price: "€ 12,800,000",
      beds: 9,
      baths: 10,
      sqft: 15000,
    },
    {
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG91c2V8ZW58MHx8MHx8fDA%3D",
      badge: "Island Estates",
      title: "Isle Azura",
      location: "Seychelles",
      price: "€ 22,000,000",
      beds: 8,
      baths: 9,
      sqft: 11500,
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661915661139-5b6a4e4a6fcc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG91c2V8ZW58MHx8MHx8fDA%3D",
      badge: "Mountain Lodge",
      title: "Alpine Peak Chalet",
      location: "St. Moritz, Switzerland",
      price: "€ 7,900,000",
      beds: 5,
      baths: 6,
      sqft: 7400,
    },
    {
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvdXNlfGVufDB8fDB8fHww",
      badge: "Coastal Haven",
      title: "Villa Azzurra",
      location: "Santorini, Greece",
      price: "€ 4,300,000",
      beds: 4,
      baths: 4,
      sqft: 5100,
    },
  ];

  return (
    <section className="explore">
      {/* HERO */}
      <div className="explore__hero">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Mansion"
        />
        <div className="explore__heroText">
          <h1>Curated Global Residences</h1>
          <p>Explore iconic properties hand-picked for the discerning few.</p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="explore__filterBar">
        <select>
          <option>All Regions</option>
          <option>Europe</option>
          <option>Middle East</option>
          <option>Caribbean</option>
          <option>Asia-Pacific</option>
        </select>
        <select>
          <option>All Types</option>
          <option>Villa</option>
          <option>Penthouse</option>
          <option>Island</option>
          <option>Heritage</option>
        </select>
        <select>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* GRID */}
      <div className="explore__grid">
        {properties.map((p, idx) => (
          <article key={idx} className="explore__card">
            <div className="explore__imgWrap">
              <img src={p.img} alt={p.title} />
              <div className="explore__badge">{p.badge}</div>
            </div>
            <div className="explore__details">
              <h3>{p.title}</h3>
              <p className="explore__loc">{p.location}</p>
              <p className="explore__price">{p.price}</p>
              <ul className="explore__meta">
                <li>{p.beds} Beds</li>
                <li>{p.baths} Baths</li>
                <li>{p.sqft.toLocaleString()} Sqft</li>
              </ul>
              <button className="explore__btn">Schedule Viewing</button>
            </div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="explore__cta">
        <h2>Seeking something even rarer?</h2>
        <p>Our off-market inventory awaits.</p>
        <button className="explore__ctaBtn">Contact Private Office</button>
      </div>
    </section>
  );
}

export default Explore;
