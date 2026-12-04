
import { Link } from "react-router-dom";

function OrderSuccess() {
  const savedOrder = localStorage.getItem("urban-table-order");
  const order = savedOrder ? JSON.parse(savedOrder) : null;

  if (!order) {
    return (
      <section className="section inner-page">
        <div className="empty-state">
          <h2>No order found</h2>
          <Link to="/menu" className="gold-button">
            Explore Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section inner-page">
      <div className="order-success">
        <div className="success-icon">✓</div>

        <span className="eyebrow">THE URBAN TABLE</span>

        <h1>Order <span>Confirmed!</span></h1>

        <p>
          Thank you, {order.customer.name}! Your order has been
          placed successfully.
        </p>

        <div className="order-details">
          <h2>Order Summary</h2>

          {order.items.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>

          {order.discount > 0 && (
            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>-${order.discount.toFixed(2)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="summary-total">
            <span>Order Total</span>
            <strong>${order.total.toFixed(2)}</strong>
          </div>
        </div>

        <div className="customer-details">
          <h2>Delivery Information</h2>

          <p><strong>Name:</strong> {order.customer.name}</p>
          <p><strong>Email:</strong> {order.customer.email}</p>
          <p><strong>Phone:</strong> {order.customer.phone}</p>
          <p><strong>Address:</strong> {order.customer.address}</p>
          <p><strong>City:</strong> {order.customer.city}</p>
        </div>

        <Link to="/menu" className="gold-button">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}

export default OrderSuccess;
