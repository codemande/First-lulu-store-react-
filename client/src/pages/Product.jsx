import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/useCart.jsx";

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, comment: "" });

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

  function handleReviewChange(e) {
    setReviewForm({ ...reviewForm, [e.target.name]: e.target.value });
  }

  function submitReview(e) {
    e.preventDefault();
    setReviews([...reviews, { ...reviewForm }]);
    setReviewForm({ name: "", rating: 5, comment: "" });
  }

  if (loading)
    return <div className="container" style={{ padding: "2rem 0" }}>Loading product...</div>;

  if (error)
    return <div className="container" style={{ padding: "2rem 0", color: "red" }}>{error}</div>;

  if (!product)
    return <div className="container" style={{ padding: "2rem 0" }}>Product not found.</div>;

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <Link to="/products" className="btn" style={{ marginBottom: "1rem" }}>
        ← Back to Products
      </Link>

      <div className="card product-detail" style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
        {/* Product Image */}
        <div style={{ flex: "1 1 300px", maxWidth: "300px" }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", borderRadius: "8px", objectFit: "cover" }}
          />
        </div>

        {/* Product Info & Reviews */}
        <div style={{ flex: "2 1 400px", display: "flex", flexDirection: "column" }}>
          <h2>{product.name}</h2>
          <p style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--accent)" }}>
            ₦{product.price.toLocaleString()}
          </p>
          <p>{product.description}</p>

          {/* Quantity Selector */}
          <div className="quantity" style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "1rem 0" }}>
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="qty-btn">–</button>
            <span style={{ minWidth: "30px", textAlign: "center", fontWeight: "bold" }}>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="qty-btn">+</button>
          </div>

          <button className="btn" style={{ marginBottom: "1rem" }} onClick={() => addToCart(product, qty)}>
            Add {qty} to Cart 🛒
          </button>

          {/* ===== Reviews Section ===== */}
          <div className="card" style={{ padding: "1rem", marginTop: "1rem", background: "#fafafa" }}>
            <h3>Leave a Review</h3>
            <form onSubmit={submitReview} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={reviewForm.name}
                onChange={handleReviewChange}
                required
                style={{ padding: "0.5rem", borderRadius: "6px", border: "1px solid var(--border)" }}
              />
              <select
                name="rating"
                value={reviewForm.rating}
                onChange={handleReviewChange}
                style={{ padding: "0.5rem", borderRadius: "6px", border: "1px solid var(--border)" }}
              >
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ⭐️</option>)}
              </select>
              <textarea
                name="comment"
                placeholder="Your review"
                value={reviewForm.comment}
                onChange={handleReviewChange}
                required
                style={{ padding: "0.5rem", borderRadius: "6px", border: "1px solid var(--border)" }}
              />
              <button type="submit" className="btn">Submit Review</button>
            </form>

            {/* Display Reviews */}
            {reviews.length > 0 && (
              <div style={{ marginTop: "1rem" }}>
                <h3>Reviews ({reviews.length})</h3>
                {reviews.map((r, idx) => (
                  <div key={idx} style={{ borderTop: "1px solid #ddd", padding: "0.5rem 0" }}>
                    <strong>{r.name}</strong> - {r.rating} ⭐️
                    <p>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
