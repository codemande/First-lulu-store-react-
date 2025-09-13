import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import ThankYou from "./pages/ThankYou.jsx";
import Track from "./pages/Track.jsx";
import Admin from "./pages/Admin.jsx";
import Checkout from "./pages/Checkout.jsx";
import { Login, Signup } from "./pages/Auth.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";

import useAdminAuth from "./hooks/useAdminAuth.js"; // ✅ <-- import our hook

export default function App() {
  const { isAuthenticated } = useAdminAuth(); // ✅ get auth state from context

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/track/:ref?" element={<Track />} />

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            isAuthenticated ? <Admin /> : <Navigate to="/admin/login" replace />
          }
        />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Regular User Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 404 Fallback */}
        <Route
          path="*"
          element={
            <div className="container" style={{ padding: "2rem 0" }}>
              <h2>404 - Page Not Found</h2>
            </div>
          }
        />
      </Routes>
    </>
  );
}
