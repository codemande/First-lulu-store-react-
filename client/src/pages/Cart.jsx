import { useCart } from "../context/useCart.jsx";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "2rem 0" }}>
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2>Your Cart</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {cart.map((item) => (
          <li
            key={item.id}
            style={{
              borderBottom: "1px solid #ddd",
              marginBottom: "1rem",
              paddingBottom: "1rem",
            }}
          >
            <h3>{item.name}</h3>
            <p>₦{item.price.toLocaleString()}</p>
            <button className="btn" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
