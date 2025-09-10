import { useCart } from "../context/useCart.jsx";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();

  // ✅ calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "2rem 0", textAlign: "center" }}>
        <h2>Your Cart is Empty 🛒</h2>
        <Link to="/products" className="btn" style={{ marginTop: "1rem" }}>
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2 style={{ marginBottom: "1.5rem" }}>Your Cart</h2>

      <div className="cart-list" style={{ display: "grid", gap: "1rem" }}>
        {cart.map((item) => (
          <div
            className="cart-item card"
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "1rem",
            }}
          >
            {/* ✅ Product Image */}
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "6px",
                objectFit: "cover",
              }}
            />

            {/* ✅ Product Details */}
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 0.25rem" }}>{item.name}</h3>
              <p style={{ margin: 0, fontWeight: "500", color: "var(--accent)" }}>
                ₦{item.price.toLocaleString()}
              </p>

              {/* Quantity controls */}
              <div
                className="qty-controls"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginTop: "0.5rem",
                }}
              >
                <button
                  className="btn"
                  style={{ padding: "0.25rem 0.75rem" }}
                  onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                >
                  –
                </button>
                <span style={{ minWidth: "24px", textAlign: "center" }}>
                  {item.qty}
                </span>
                <button
                  className="btn"
                  style={{ padding: "0.25rem 0.75rem" }}
                  onClick={() => updateQty(item.id, item.qty + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* ✅ Item Total + Remove */}
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: "0 0 0.5rem", fontWeight: "bold" }}>
                ₦{(item.price * item.qty).toLocaleString()}
              </p>
              <button
                className="btn"
                style={{ background: "var(--danger)", border: "none" }}
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Cart Total */}
      <div
        className="cart-total"
        style={{
          marginTop: "2rem",
          paddingTop: "1rem",
          borderTop: "1px solid var(--border)",
          textAlign: "right",
        }}
      >
        <h3>Total: ₦{total.toLocaleString()}</h3>
        <Link
          to="/checkout"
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
            textDecoration: "none"
          }}
        >
          Proceed to Checkout
        </Link>

      </div>
    </div>
  );
}
