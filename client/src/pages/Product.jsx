import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/useCart.jsx";// 🛒 import cart context

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart(); // get addToCart from context
  

  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/products/${slug}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load product.");
        setLoading(false);
      });
  }, [slug]);

  if (loading)
    return (
      <div className="container" style={{ padding: "2rem 0" }}>
        <p>Loading product...</p>
      </div>
    );

  if (error)
    return (
      <div className="container" style={{ padding: "2rem 0" }}>
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );

  if (!product)
    return (
      <div className="container" style={{ padding: "2rem 0" }}>
        <p>Product not found.</p>
      </div>
    );

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <Link to="/products" className="btn" style={{ marginBottom: "1rem" }}>
        ← Back to Products
      </Link>

      <div
        className="card product-detail"
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          style={{
            maxWidth: "300px",
            width: "100%",
            borderRadius: "8px",
            flex: "1 1 300px",
          }}
        />

        <div style={{ flex: "2 1 400px" }}>
          <h2>{product.name}</h2>
          <p
            style={{
              fontSize: "1.25rem",
              fontWeight: "bold",
              color: "var(--accent)",
            }}
          >
            ₦{product.price.toLocaleString()}
          </p>
          <p style={{ marginBottom: "1rem" }}>{product.description}</p>

          {/* 🔢 Quantity Selector */}
          <div className="quantity" style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "1rem 0" }}>
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="qty-btn"
            >
              –
            </button>
            <span style={{ minWidth: "30px", textAlign: "center", fontWeight: "bold" }}>{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="qty-btn"
            >
              +
            </button>
          </div>

          {/* 🛒 Add to Cart */}
          <button
            className="btn"
            style={{ marginTop: "0.5rem" }}
            onClick={() => addToCart(product, qty)}
          >
            Add {qty} to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}
