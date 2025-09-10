import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, Link } from "react-router-dom";

export default function Products(){

  const [params] = useSearchParams();
  const q = params.get('query') || '';
  const [items, setItems] = useState([]);

  useEffect(()=>{
    axios.get(`http://localhost:4000/api/products`, { params: { query: q } })
      .then(res => setItems(res.data))
      .catch(console.error);
  }, [q]);

  return (
    <div className="container" style={{padding:'2rem 0'}}>

      <h2 style={{margin:'0 0 1rem'}}>Products {q && `(search: "${q}")`}</h2>

      <div className="grid grid-3">
        {items.map((p) => (
          <article className="card" key={p.id}>
            {/* ✅ Product Image */}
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
            <Link className="btn" to={`/product/${p.slug}`}>
              View
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
