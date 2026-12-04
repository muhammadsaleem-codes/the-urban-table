
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: ""
  });

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const savedCoupon = localStorage.getItem("urban-table-coupon");

  const discount =
    savedCoupon === "WELCOME10" ? subtotal * 0.10 : 0;

  const total = subtotal - discount;

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const order = {
      id: Date.now(),
      customer: formData,
      items: cart,
      subtotal,
      discount,
      total,
      status: "Pending",
      orderDate: new Date().toISOString()
    };

    // Get all previous orders
    let previousOrders = [];

    try {
      const savedOrders = localStorage.getItem("urban-table-orders");
      previousOrders = savedOrders ? JSON.parse(savedOrders) : [];

      if (!Array.isArray(previousOrders)) {
        previousOrders = [];
      }
    } catch (error) {
      console.error("Could not load previous orders:", error);
    }

    // Add new order to previous orders
    const updatedOrders = [...previousOrders, order];

    localStorage.setItem(
      "urban-table-orders",
      JSON.stringify(updatedOrders)
    );

    // Keep latest order for confirmation page
    localStorage.setItem(
      "urban-table-order",
      JSON.stringify(order)
    );

    // Clear cart and coupon
    clearCart();
    localStorage.removeItem("urban-table-coupon");

    // Open confirmation page
    navigate("/order-success");
  }

  if (cart.length === 0) {
    return (
      <section className="section inner-page">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some dishes before checking out.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section inner-page">
      <div className="page-heading">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Secure <span>Checkout</span></h1>
        <p>Enter your details to complete your order.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <label>
            Full Name
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              placeholder="Your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Delivery Address
            <textarea
              name="address"
              placeholder="Enter your complete address"
              rows="4"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            City
            <input
              type="text"
              name="city"
              placeholder="Your city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="gold-button">
            Place Order
          </button>
        </form>

        <div className="cart-summary">
          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
