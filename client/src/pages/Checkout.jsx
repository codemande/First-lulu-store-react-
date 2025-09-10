import { useCart } from "../context/useCart.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }


  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleSubmit(e) {
  e.preventDefault();

  const orderData = {
    items: cart,
    customer: form,
    total,
    ref: Math.floor(Math.random() * 1000000), // unique reference
    date: new Date().toISOString(),
  };

  // ✅ Save to localStorage
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(orderData);
  localStorage.setItem("orders", JSON.stringify(orders));

  clearCart(); // empty cart
  navigate("/thank-you", { state: { orderData } });
}


  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "2rem 0", textAlign: "center" }}>
        <h2>Your cart is empty 🛒</h2>
        <Link
          to="/products"
          className="btn"
          style={{
            marginTop: "1rem",
            background: "var(--accent)",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "6px",
            color: "#fff",
            textDecoration: "none",
          }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2 style={{ marginBottom: "1.5rem" }}>Checkout</h2>

      {/* Order Summary */}
      <div className="card order-summary">
        <h3>Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id} className="order-item">
            <span>{item.name} (x{item.qty})</span>
            <span>₦{(item.price * item.qty).toLocaleString()}</span>
          </div>
        ))}
        <hr />
        <h3>Total: ₦{total.toLocaleString()}</h3>
      </div>

      {/* Checkout Form */}
      <form className="card checkout-form" onSubmit={handleSubmit}>
        <h3>Shipping Information</h3>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <textarea
          name="address"
          placeholder="Shipping Address"
          value={form.address}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="btn submit-btn">
          Place Order
        </button>
      </form>

    </div>
  );
}
