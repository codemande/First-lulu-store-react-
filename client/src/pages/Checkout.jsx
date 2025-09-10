import { useCart } from "../context/useCart.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart(); // ✅ get clearCart

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const orderData = {
      items: cart,
      customer: form,
      total,
    };
    console.log("📦 Order placed:", orderData);

    clearCart(); //empty cart
    // 👉 redirect to a "thank you" page
    navigate("/thank-you", { state: { orderData } });
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "2rem 0" }}>
        <h2>Your cart is empty 🛒</h2>
        <Link to="/products" className="btn" style={{ marginTop: "1rem" }}>
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2>Checkout</h2>

      {/* Order Summary */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3>Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", margin: "0.5rem 0" }}>
            <span>{item.name} (x{item.qty})</span>
            <span>₦{(item.price * item.qty).toLocaleString()}</span>
          </div>
        ))}
        <hr />
        <h3>Total: ₦{total.toLocaleString()}</h3>
      </div>

      {/* Checkout Form */}
      <form onSubmit={handleSubmit} className="card">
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

        <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Place Order
        </button>
      </form>
    </div>
  );
}
