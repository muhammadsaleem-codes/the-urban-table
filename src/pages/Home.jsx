import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import FoodCard from "../components/FoodCard";
import menuData from "../data/menuData";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">AN EXPERIENCE BEYOND DINING</span>
          <h1>Where Every <span>Meal</span> Becomes a Memory.</h1>
          <p>
            Discover exceptional flavours, thoughtfully crafted dishes
            and moments worth sharing.
          </p>

          <div className="hero-actions">
            <Link to="/menu" className="gold-button">
              Explore Our Menu <ArrowRight size={18} />
            </Link>
            <Link to="/reservation" className="text-button">
              Reserve a Table
            </Link>
          </div>

          <div className="hero-rating">
            <Star fill="currentColor" size={17} />
            <strong>4.9/5</strong>
            <span>Crafted with passion</span>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <span className="eyebrow">WELCOME TO THE URBAN TABLE</span>
        <h2>More Than Food.<br /><span>It's an Experience.</span></h2>
        <p>
          We believe dining is about bringing people together.
          Every plate tells a story, every ingredient has a purpose,
          and every visit deserves to be memorable.
        </p>
        <Link to="/about" className="text-button">
          Discover Our Story <ArrowRight size={17} />
        </Link>
      </section>

      <section className="section menu-preview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR SIGNATURE SELECTION</span>
            <h2>Guest <span>Favourites</span></h2>
          </div>
          <Link to="/menu" className="text-button">
            View Full Menu <ArrowRight size={17} />
          </Link>
        </div>

        <div className="food-grid">
          {menuData.slice(0, 3).map(item => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="reservation-banner">
        <span className="eyebrow">YOUR TABLE IS WAITING</span>
        <h2>Make Tonight <span>Special.</span></h2>
        <p>Great food tastes even better when shared.</p>
        <Link to="/reservation" className="gold-button">
          Reserve Your Table <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

export default Home;