import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Track() {
  const navigate = useNavigate();
  const { ref: paramRef } = useParams();

  const [ref, setRef] = useState(paramRef || "");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (paramRef) {
      searchOrder(paramRef);
    }
  }, [paramRef]);

  function searchOrder(refNumber) {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const found = orders.find((o) => o.ref.toString() === refNumber.toString());
    setOrder(found || null);
    setSearched(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!ref.trim()) return;

    // ✅ Update URL and search
    navigate(`/track/${ref.trim()}`);
    searchOrder(ref.trim());
  }

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2>Track Your Order</h2>

      {/* Tracking Form */}
      <form
        onSubmit={handleSubmit}
        className="track-form"
        style={{
          margin: "1rem 0",
          display: "flex",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Enter your order reference"
          value={ref}
          onChange={(e) => setRef(e.target.value)}
          style={{
            flex: "1",
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
          required
        />
        <button
          type="submit"
          className="btn"
          style={{ flexShrink: 0, background: "var(--accent)", color: "#fff", border: "none" }}
        >
          Track
        </button>
      </form>

      {/* Feedback for missing order */}
      {searched && !order && (
        <div style={{ marginTop: "1rem", color: "red" }}>
          ❌ No order found with reference <strong>#{ref}</strong>.
        </div>
      )}

      {/* Display Order Details */}
      {order && (
        <div
          className="track-order-card"
          style={{
            marginTop: "1rem",
            padding: "1.5rem",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "#fafafa",
          }}
        >
          <p><strong>Reference:</strong> #{order.ref}</p>
          <p><strong>Customer:</strong> {order.customer.name}</p>
          <p><strong>Email:</strong> {order.customer.email}</p>
          <p><strong>Phone:</strong> {order.customer.phone}</p>
          <p><strong>Address:</strong> {order.customer.address}</p>
          <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>

          <hr />

          <h3>Items</h3>
          {order.items.map((item) => (
            <div
              key={item.id}
              style={{ display: "flex", justifyContent: "space-between", margin: "0.5rem 0" }}
            >
              <span>{item.name} (x{item.qty})</span>
              <span>₦{(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}

          <hr />
          <h3>Total: ₦{order.total.toLocaleString()}</h3>
        </div>
      )}
    </div>
  );
}
