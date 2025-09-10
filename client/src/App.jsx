import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Product from "./pages/Product";
import Cart from "./pages/Cart.jsx";
import ThankYou from "./pages/ThankYou.jsx"
import Track from "./pages/Track.jsx";
import Admin from "./pages/Admin.jsx";
import Checkout from "./pages/Checkout.jsx";
import { Login, Signup } from "./pages/Auth.jsx";

export default function App(){
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/track/:ref?" element={<Track/>} />
        <Route path="/admin" element={<Admin/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route 
          path="*" 
          element={
            <div className="container" style={{padding:'2rem 0'}}>
              <h2>Not found</h2>
            </div>} 
        />
      </Routes>
    </>
  )
}