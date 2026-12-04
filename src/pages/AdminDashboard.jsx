
import { useState, useEffect } from "react";
import menuData from "../data/menuData";

function AdminDashboard() {
  // Orders
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("urban-table-orders") || "[]"
      );

      return Array.isArray(savedOrders) ? savedOrders : [];
    } catch (error) {
      console.error("Could not load orders:", error);
      return [];
    }
  });

  // Menu Items
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const savedMenu = localStorage.getItem("urban-table-menu");
      return savedMenu ? JSON.parse(savedMenu) : menuData;
    } catch (error) {
      console.error("Could not load menu:", error);
      return menuData;
    }
  });

  const [formData, setFormData] = useState({
    name: "",
    category: "Starters",
    description: "",
    price: "",
    image: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const orderStatuses = [
    "Pending",
    "Preparing",
    "Ready",
    "Delivered"
  ];

  // Save orders
  useEffect(() => {
    localStorage.setItem(
      "urban-table-orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // Save menu
  useEffect(() => {
    localStorage.setItem(
      "urban-table-menu",
      JSON.stringify(menuItems)
    );
  }, [menuItems]);

  const totalSales = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  // Menu Functions
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      category: formData.category,
      description: formData.description.trim(),
      price: Number(formData.price),
      image: formData.image.trim()
    };

    if (editingId) {
      setMenuItems((previousItems) =>
        previousItems.map((item) =>
          item.id === editingId ? newItem : item
        )
      );
    } else {
      setMenuItems((previousItems) => [
        ...previousItems,
        newItem
      ]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setFormData({
      name: item.name,
      category: item.category,
      description: item.description,
      price: String(item.price),
      image: item.image
    });

    setEditingId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this dish?"
    );

    if (!confirmDelete) return;

    setMenuItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  }

  function resetForm() {
    setFormData({
      name: "",
      category: "Starters",
      description: "",
      price: "",
      image: ""
    });

    setEditingId(null);
  }

  // Order Functions
  function handleStatusChange(orderId, newStatus) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  function toggleOrderDetails(orderId) {
    setExpandedOrderId((currentId) =>
      currentId === orderId ? null : orderId
    );
  }

  return (
    <section className="section inner-page admin-dashboard">
      <div className="page-heading">
        <span className="eyebrow">THE URBAN TABLE</span>
        <h1>Admin <span>Dashboard</span></h1>
        <p>Manage your restaurant from one place.</p>
      </div>

      {/* Dashboard Statistics */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Orders</h3>
          <strong>{orders.length}</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Total Menu Items</h3>
          <strong>{menuItems.length}</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Total Sales</h3>
          <strong>${totalSales.toFixed(2)}</strong>
        </div>
      </div>

      {/* Menu Management */}
      <div className="admin-section">
        <h2>Menu Management</h2>
        <p>Add new dishes or update your existing menu.</p>

        <form
          className="admin-menu-form"
          onSubmit={handleSubmit}
        >
          <h3>
            {editingId ? "Edit Dish" : "Add New Dish"}
          </h3>

          <label>
            Dish Name
            <input
              type="text"
              name="name"
              placeholder="Enter dish name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Starters">Starters</option>
              <option value="Main Course">Main Course</option>
              <option value="Desserts">Desserts</option>
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              placeholder="Enter dish description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              required
            />
          </label>

          <label>
            Price ($)
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </label>

          <label>
            Image URL
            <input
              type="url"
              name="image"
              placeholder="Paste image URL"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="gold-button">
            {editingId ? "Update Dish" : "Add Dish"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="cancel-button"
            >
              Cancel Edit
            </button>
          )}
        </form>

        {/* Existing Menu Items */}
        <div className="admin-menu-list">
          <h3>All Menu Items ({menuItems.length})</h3>

          {menuItems.length === 0 ? (
            <p>No dishes available. Add your first dish above.</p>
          ) : (
            <div className="admin-menu-grid">
              {menuItems.map((item) => (
                <div className="admin-menu-card" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="admin-menu-info">
                    <h4>{item.name}</h4>
                    <p>{item.category}</p>
                    <strong>${Number(item.price).toFixed(2)}</strong>
                    <p>{item.description}</p>

                    <div className="admin-menu-actions">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Orders Management */}
      <div className="admin-section">
        <h2>Orders Management</h2>
        <p>View customer orders and manage their status.</p>

        {orders.length === 0 ? (
          <p>No orders available yet. Place a test order from the Menu page.</p>
        ) : (
          <div className="admin-orders-list">
            {orders.map((order) => (
              <div className="admin-order-card" key={order.id}>
                <div className="admin-order">
                  <div>
                    <h3>
                      {order.customer?.name || "Customer"}
                    </h3>

                    <p>Order ID: {order.id}</p>

                    <p>
                      {order.orderDate
                        ? new Date(order.orderDate).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>

                  <div>
                    <strong>
                      ${Number(order.total || 0).toFixed(2)}
                    </strong>

                    <p>
                      Status: {order.status || "Pending"}
                    </p>
                  </div>
                </div>

                <div className="admin-order-controls">
                  <button
                    type="button"
                    onClick={() => toggleOrderDetails(order.id)}
                  >
                    {expandedOrderId === order.id
                      ? "Hide Details"
                      : "View Details"}
                  </button>

                  <label>
                    Update Status

                    <select
                      value={order.status || "Pending"}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          e.target.value
                        )
                      }
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {expandedOrderId === order.id && (
                  <div className="admin-order-details">
                    <h3>Customer Information</h3>

                    <p>
                      <strong>Name:</strong>{" "}
                      {order.customer?.name || "Not available"}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {order.customer?.email || "Not available"}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {order.customer?.phone || "Not available"}
                    </p>

                    <p>
                      <strong>Address:</strong>{" "}
                      {order.customer?.address || "Not available"}
                    </p>

                    <p>
                      <strong>City:</strong>{" "}
                      {order.customer?.city || "Not available"}
                    </p>

                    <h3>Ordered Dishes</h3>

                    {order.items?.map((item, index) => (
                      <div
                        className="admin-order-item"
                        key={`${item.id}-${index}`}
                      >
                        <span>
                          {item.name} × {item.quantity}
                        </span>

                        <strong>
                          $
                          {(
                            Number(item.price) *
                            Number(item.quantity)
                          ).toFixed(2)}
                        </strong>
                      </div>
                    ))}

                    <div className="admin-order-total">
                      <span>Order Total</span>
                      <strong>
                        ${Number(order.total || 0).toFixed(2)}
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;
