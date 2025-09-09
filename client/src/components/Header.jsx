import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header(){
  const [q, setQ] = useState("");
  const nav = useNavigate();

  function onSubmit(e){
    e.preventDefault();
    nav(`/products?query=${encodeURIComponent(q)}`);
  }

  return (
    <header className="header">

      <div className="container" style={{display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 0'}}>

        <Link to="/" style={{fontWeight:700, fontSize:'1.25rem'}}>Lulu <span style={{color:'var(--accent)'}}>Stores</span></Link>

        <form onSubmit={onSubmit} style={{flex:1}}>

          <input className="search" placeholder="Search products…" value={q} onChange={e=>setQ(e.target.value)} />
          
        </form>

        <nav style={{display:'flex', gap:'1rem'}}>
          <Link to="/cart" title="Cart">🛒</Link>
          <Link to="/login" title="Account">👤</Link>
        </nav>

      </div>
    </header>
  )
}
