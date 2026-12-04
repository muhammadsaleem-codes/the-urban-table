
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, addToCart, decreaseQuantity, removeFromCart } =
    useContext(CartContext);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    return localStorage.getItem("urban-table-coupon") || "";
  });
  const [couponMessage, setCouponMessage] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount =
    appliedCoupon === "WELCOME10" ? subtotal * 0.10 : 0;

  const total = subtotal - discount;

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("urban-table-coupon", appliedCoupon);
    } else {
      localStorage.removeItem("urban-table-coupon");
    }
  }, [appliedCoupon]);

  function handleApplyCoupon() {
    const code = couponInput.trim().toUpperCase();

    if (code === "WELCOME10") {
      setAppliedCoupon(code);
      setCouponMessage("Success! 10% discount applied.");
    } else {
      setCouponMessage("Invalid coupon code. Please try again.");
    }
  }

  function handleRemoveCoupon() {
    setAppliedCoupon("");
    setCouponInput("");
    setCouponMessage("Coupon removed.");
  }

  return (
    <section className="section inner-page">
      <div className="page-heading">
        <span className="eyebrow">YOUR ORDER</span>
        <h1>Shopping <span>Cart</span></h1>
        <p>Review your selected dishes.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some delicious dishes from our menu!</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Price: ${item.price.toFixed(2)}</p>

                  <div className="cart-quantity">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => addToCart(item)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="coupon-box">
              <label htmlFor="coupon">Promo Code</label>

              <div className="coupon-input">
                <input
                  id="coupon"
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponMessage("");
                  }}
                />

                <button type="button" onClick={handleApplyCoupon}>
                  Apply
                </button>
              </div>

              {couponMessage && (
                <p className={
                  appliedCoupon
                    ? "coupon-message success"
                    : "coupon-message error"
                }>
                  {couponMessage}
                </p>
              )}

              {appliedCoupon && (
                <button
                  type="button"
                  className="remove-coupon"
                  onClick={handleRemoveCoupon}
                >
                  Remove Coupon
                </button>
              )}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="summary-row discount-row">
                <span>Discount (10%)</span>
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

            <Link to="/checkout" className="gold-button checkout-button">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;
