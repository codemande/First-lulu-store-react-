// src/pages/ThankYou.jsx
import { Link } from "react-router-dom";

export default function ThankYou() {
  // Example: show dummy order details — later you can replace with real backend data
  const orderRef = Math.floor(Math.random() * 1000000);

  return (
    <div className="container" style={{ padding: "2rem 0", textAlign: "center" }}>
      <h2>🎉 Thank you for your order!</h2>
      <p>Your order has been placed successfully.</p>

      <div
        style={{
          margin: "2rem auto",
          padding: "1.5rem",
          maxWidth: "400px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          background: "#fafafa",
        }}
      >
        <h3>Order Summary</h3>
        <p><strong>Reference:</strong> #{orderRef}</p>
        <p>You will receive a confirmation email shortly.</p>
      </div>

      <Link
        to="/products"
        className="btn"
        style={{
          marginTop: "1rem",
          background: "var(--accent)",
          border: "none",
          display: "inline-block",
          textAlign: "center",
          padding: "0.75rem 1.5rem",
          borderRadius: "6px",
          color: "#fff",
          textDecoration: "none",
        }}
      >
        Continue Shopping 🛍️
      </Link>
    </div>
  );
}
