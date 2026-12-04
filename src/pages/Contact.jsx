
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    e.currentTarget.reset();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  }

  return (
    <section className="page-section">
      <div className="section-heading">
        <small>GET IN TOUCH</small>
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <textarea
          placeholder="Your Message"
          rows="5"
          required
        />

        <button type="submit" className="gold-button">
          Send Message
        </button>

        {submitted && (
          <p className="success-message">
            Thank you! Your demo message has been submitted.
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;
