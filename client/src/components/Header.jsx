import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/useCart.jsx";

export default function Header() {
  const [q, setQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useNavigate();

  const { cart } = useCart();

  // ✅ count total quantity instead of cart.length
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function onSubmit(e) {
    e.preventDefault();
    if (q.trim()) {
      nav(`/products?query=${encodeURIComponent(q)}`);
      setQ(""); // clear search box
      setMenuOpen(false); // close mobile menu when searching
    }
  }

  useEffect(() => {
    function handleScroll() {
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 10);
      });
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        {/* ✅ Logo */}
        <Link to="/" className="logo">
          Lulu <span>Stores</span>
        </Link>

        {/* ✅ Search bar */}
        <form onSubmit={onSubmit} className="search-form">
          <input
            className="search"
            placeholder="Search products…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>

        {/* ✅ Desktop Nav */}
        <ul className="nav-links desktop-only">
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/track">Track Order</Link></li>
          <li>
            <Link to="/cart" style={{ position: "relative" }}>
              🛒
              {cartCount > 0 && (
                <span key={cartCount} className="cart-count bounce">
                  {cartCount}
                </span>
              )}
            </Link>
          </li>
          <li><Link to="/login">👤</Link></li>
        </ul>

        {/* ✅ Mobile menu toggle */}
        <button
          className="menu-toggle mobile-only"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* ✅ Mobile Nav Panel */}
      {menuOpen && (
        <div className="mobile-nav">
          <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
          <Link to="/track" onClick={() => setMenuOpen(false)}>Track Order</Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)} style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ position: "relative" }}>
              🛒
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </span>
            Cart
          </Link>

          <Link to="/login" onClick={() => setMenuOpen(false)}>👤 Account</Link>
        </div>
      )}
    </header>
  );
}
