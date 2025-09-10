import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/useCart.jsx";// 🛒 import cart context

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <Link to="/products" className="btn" style={{ marginBottom: "1rem" }}>
        ← Back to Products
      </Link>

      <div className="card" style={{ display: "flex", gap: "2rem" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ maxWidth: "300px", borderRadius: "8px" }}
        />

        <div>
          <h2>{product.name}</h2>
          <p style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
            ₦{product.price.toLocaleString()}
          </p>
          <p>{product.description}</p>

          {/* 🛒 Global Add to Cart */}
          <button
            className="btn"
            style={{ marginTop: "1rem" }}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
