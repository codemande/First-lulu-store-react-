import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]); // 🛒 cart state (temporary, per page load)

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

  const addToCart = () => {
    setCart([...cart, product]); // add product into cart array
    alert(`${product.name} added to cart ✅`);
  };

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <Link to="/products" className="btn" style={{ marginBottom: "1rem" }}>
        ← Back to Products
      </Link>

      <div
        className="card"
        style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}
      >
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

          {/* 🛒 Add to Cart Button */}
          <button
            className="btn"
            style={{ marginTop: "1rem" }}
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
