import { useState, useEffect } from "react";
import axios from "axios";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("products");

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({ id: "", name: "", price: "", image: "", description: "", slug: "" });
  const [isEditing, setIsEditing] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) verifyToken(token);
  }, []);

  async function verifyToken(token) {
    try {
      await axios.get("http://localhost:4000/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsLoggedIn(true);
      fetchProducts();
      fetchOrders();
    } catch {
      localStorage.removeItem("adminToken");
      setIsLoggedIn(false);
    }
  }

  function handleLoginChange(e) {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  }

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/admin/login", loginForm);
      localStorage.setItem("adminToken", res.data.token);
      verifyToken(res.data.token);
    } catch {
      setError("Invalid email or password");
    }
  }

  async function fetchProducts() {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get("http://localhost:4000/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data);
  }

  async function fetchOrders() {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get("http://localhost:4000/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setOrders(res.data);
  }

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSaveProduct(e) {
    e.preventDefault();
    const token = localStorage.getItem("adminToken");
    if (isEditing) {
      await axios.put(`http://localhost:4000/api/products/${form.id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post("http://localhost:4000/api/products", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    setForm({ id: "", name: "", price: "", image: "", description: "", slug: "" });
    setIsEditing(false);
    fetchProducts();
  }

  function handleEdit(p) {
    setForm(p);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteProduct(id) {
    if (!window.confirm("Delete product?")) return;
    const token = localStorage.getItem("adminToken");
    await axios.delete(`http://localhost:4000/api/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProducts();
  }

  // ---------- STYLES ----------
  const container = { padding: "2rem", maxWidth: "1000px", margin: "0 auto", fontFamily: "sans-serif" };
  const tabBtn = (active) => ({
    padding: "0.75rem 1.5rem",
    border: "none",
    borderBottom: active ? "3px solid #333" : "3px solid transparent",
    background: "transparent",
    fontWeight: "bold",
    cursor: "pointer",
    color: active ? "#333" : "#777"
  });
  const card = { background: "#fff", padding: "1rem", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" };
  const btn = {
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#333",
    color: "#fff"
  };
  const dangerBtn = { ...btn, background: "#c0392b" };

  // ---------- UI ----------
  if (!isLoggedIn) {
    return (
      <div style={container}>
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin} style={{ ...card, maxWidth: "400px", marginTop: "1rem", display: "grid", gap: "1rem" }}>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <input
            type="email" name="email" placeholder="Email"
            value={loginForm.email} onChange={handleLoginChange}
            required style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input
            type="password" name="password" placeholder="Password"
            value={loginForm.password} onChange={handleLoginChange}
            required style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <button type="submit" style={btn}>Login</button>
        </form>
      </div>
    );
  }

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "2rem" }}>Admin Dashboard</h2>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem", borderBottom: "1px solid #eee" }}>
        <button style={tabBtn(activeTab === "products")} onClick={() => setActiveTab("products")}>Products</button>
        <button style={tabBtn(activeTab === "orders")} onClick={() => setActiveTab("orders")}>Orders</button>
      </div>

      {activeTab === "products" && (
        <div>
          <h3 style={{ marginBottom: "1rem" }}>{isEditing ? "Edit Product" : "Add Product"}</h3>
          <form onSubmit={handleSaveProduct} style={{ ...card, display: "grid", gap: "1rem", marginBottom: "2rem" }}>
            <input name="name" value={form.name} onChange={handleFormChange} placeholder="Product name" required style={{ padding: "0.75rem" }} />
            <input name="price" value={form.price} onChange={handleFormChange} placeholder="Price" type="number" required style={{ padding: "0.75rem" }} />
            <input name="image" value={form.image} onChange={handleFormChange} placeholder="Image URL" required style={{ padding: "0.75rem" }} />
            <input name="slug" value={form.slug} onChange={handleFormChange} placeholder="Slug" required style={{ padding: "0.75rem" }} />
            <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Product description" rows="3" style={{ padding: "0.75rem" }} />
            <button type="submit" style={btn}>{isEditing ? "Update" : "Add"} Product</button>
          </form>

          {/* Product Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {products.map((p) => (
              <div key={p.id} style={card}>
                <img src={p.image} alt={p.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" }} />
                <h4 style={{ margin: "0.5rem 0" }}>{p.name}</h4>
                <p style={{ color: "#555" }}>₦{p.price}</p>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button style={btn} onClick={() => handleEdit(p)}>Edit</button>
                  <button style={dangerBtn} onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Orders</h3>
          {orders.length === 0 && <p>No orders yet.</p>}
          <div style={{ display: "grid", gap: "1rem" }}>
            {orders.map((o) => (
              <div key={o.ref} style={card}>
                <strong>Order #{o.ref}</strong> — ₦{o.total}
                <div>Status: {o.status}</div>
                <div>Shipping: {o.shipping}</div>
                <div>Date: {new Date(o.created_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
