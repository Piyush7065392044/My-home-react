// Contact.jsx
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      {/* HERO */}
      <div className="contact__hero">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury entrance"
        />
        <div className="contact__heroText">
          <h1>Let's Create Your Legacy</h1>
          <p>Reach out for a confidential, white-glove consultation.</p>
        </div>
      </div>

      <div className="contact__wrap">
        {/* INFO BAR */}
        <div className="contact__info">
          <div className="info__card">
            <h4>Headquarters</h4>
            <p>One Hyde Park, 100 Knightsbridge<br />London, SW1X 7LJ</p>
          </div>
          <div className="info__card">
            <h4>Phone</h4>
            <p><a href="tel:+442071234567">+44 207 123 4567</a></p>
          </div>
          <div className="info__card">
            <h4>Email</h4>
            <p><a href="mailto:concierge@luxehomes.com">concierge@luxehomes.com</a></p>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="contact__formSec">
          <div className="form__text">
            <h2>Private Consultation</h2>
            <p>
              Tell us your vision — architecture, location, budget — and we will
              respond within 24 hours with tailored options under strict NDA.
            </p>
          </div>

          <form className="contact__form">
            <div className="form__row">
              <input type="text" name="firstName" placeholder="First Name *" required />
              <input type="text" name="lastName" placeholder="Last Name *" required />
            </div>

            <div className="form__row">
              <input type="email" name="email" placeholder="Email Address *" required />
              <input type="tel" name="phone" placeholder="Phone Number" />
            </div>

            <select name="budget" required>
              <option value="">Budget Range *</option>
              <option>€1 M – €5 M</option>
              <option>€5 M – €15 M</option>
              <option>€15 M – €50 M</option>
              <option>€50 M+</option>
            </select>

            <select name="service" required>
              <option value="">Service of Interest *</option>
              <option>Custom Villa</option>
              <option>Penthouse</option>
              <option>Private Island</option>
              <option>Heritage Restoration</option>
              <option>Investment Advisory</option>
            </select>

            <textarea
              name="message"
              placeholder="Describe your vision (optional)"
              rows="5"
            ></textarea>

            <button type="submit" className="contact__btn">
              Send Confidential Brief
            </button>
          </form>
        </div>

        {/* MAP PLACEHOLDER */}
        <div className="contact__map">
          <iframe
            title="HQ"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.32792973837!2d-0.160150684176214!3d51.501478179635846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876055f3d70bdf7%3A0x15c4c1c5e0f6c9d6!2sOne%20Hyde%20Park!5e0!3m2!1sen!2suk!4v1650000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;