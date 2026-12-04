
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link to="/" className="brand">
          THE URBAN <span>TABLE.</span>
        </Link>
        <p>Good food. Great company. Unforgettable moments.</p>
      </div>

      <div className="footer-links">
        <Link to="/menu">Menu</Link>
        <Link to="/about">Our Story</Link>
        <Link to="/reservation">Reservations</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="social-links">
        <a href="#top" aria-label="Back to top">
          <ArrowUpRight />
        </a>
      </div>

      <p className="copyright">
        © 2026 The Urban Table. Concept website developed by Muhammad Saleem.
      </p>
    </footer>
  );
}

export default Footer;
