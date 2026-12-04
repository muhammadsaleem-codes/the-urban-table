
import { useState } from "react";

function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <section className="section inner-page">
      <div className="page-heading">
        <span className="eyebrow">A PLACE AT OUR TABLE</span>
        <h1>Make a <span>Reservation</span></h1>
        <p>Plan your next memorable dining experience with us.</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Full Name
            <input type="text" placeholder="Your name" required />
          </label>

          <label>
            Email Address
            <input type="email" placeholder="Your email" required />
          </label>

          <label>
            Date
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </label>

          <label>
            Time
            <input type="time" required />
          </label>

          <label>
            Guests
            <select required defaultValue="">
              <option value="" disabled>Select guests</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
              <option>5 Guests</option>
              <option>6 Guests</option>
            </select>
          </label>

          <label>
            Phone Number
            <input type="tel" placeholder="Your phone number" required />
          </label>
        </div>

        <label>
          Special Requests
          <textarea placeholder="Any special requests?" />
        </label>

        <button type="submit" className="gold-button">
          Request Reservation
        </button>

        {submitted && (
          <p className="success-message">
            Thank you! Your reservation request has been received.
          </p>
        )}

        <p className="form-note">
          Demo form only. No real booking is sent to a restaurant.
        </p>
      </form>
    </section>
  );
}

export default Reservation;
