import { Link } from "react-router-dom";

function About() {
  return (
    <section className="section inner-page">
      <div className="about-layout">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
            alt="Elegant restaurant dining experience"
          />
        </div>

        <div className="about-content">
          <span className="eyebrow">OUR STORY</span>
          <h1>A Passion for <span>Great Food.</span></h1>
          <p>
            The Urban Table was imagined as a place where modern dining
            meets genuine hospitality.
          </p>
          <p>
            From carefully selected ingredients to beautifully presented
            dishes, our philosophy is simple: make every moment matter.
          </p>
          <Link to="/reservation" className="gold-button">
            Experience Our Hospitality
          </Link>
        </div>
      </div>

      <div className="values-grid">
        <div><h3>01.</h3><h2>Quality</h2><p>Thoughtful ingredients and attention to every detail.</p></div>
        <div><h3>02.</h3><h2>Creativity</h2><p>Classic inspiration with a contemporary perspective.</p></div>
        <div><h3>03.</h3><h2>Hospitality</h2><p>Warm service that makes every guest feel welcome.</p></div>
      </div>
    </section>
  );
}

export default About;