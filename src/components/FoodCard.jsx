
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function FoodCard({ item }) {
  const { addToCart } = useContext(CartContext);

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(item.price);

  return (
    <article className="food-card">
      <div className="food-image">
        <img src={item.image} alt={item.name} loading="lazy" />
        <span>{formattedPrice}</span>
      </div>

      <div className="food-info">
        <small>{item.category}</small>
        <h3>{item.name}</h3>
        <p>{item.description}</p>

        <button
          onClick={() => {
            addToCart(item);
            console.log("Added to cart:", item.name);
          }}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
