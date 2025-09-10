import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, Link } from "react-router-dom";
import { useCart } from "../context/useCart.jsx";

export default function Products() {
  const [params] = useSearchParams();
  const q = params.get("query") || "";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError(null);

    axios
      .get("http://localhost:4000/api/products", { params: { query: q } })
      .then((res) => setItems(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2 style={{ margin: "0 0 1rem" }}>
        Products {q && `(search: "${q}")`}
      </h2>

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="grid grid-3">
        {!loading &&
          !error &&
          items.map((p) => (
            <article className="card" key={p.id}>
              {/* ✅ Product Image */}
              <Link to={`/product/${p.slug}`}>
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "0.5rem",
                  }}
                />
                <h3 style={{ margin: "0 0 .5rem" }}>{p.name}</h3>
                <p style={{ margin: "0 0 1rem" }}>
                  ₦{p.price.toLocaleString()}
                </p>
              </Link>

              <button
                className="btn"
                style={{ width: "100%" }}
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>
            </article>
          ))}
      </div>
    </div>
  );
}