import { Link } from "react-router-dom";

export default function Home(){
  return (
    <>
      <section className="hero">
        <div className="container" style={{padding:'2rem 0 3rem'}}>
          <div className="card slide" style={{textAlign:'center'}}>
            <h1 style={{margin:'0 0 .5rem'}}>
              Big September Deals
            </h1>
            <p style={{margin:'0 0 1rem', opacity:.8}}>
              Up to 30% off select items.
            </p>
            <Link className="btn" to="/products">
              Shop now
            </Link>
          </div>
        </div>
      </section>

      <section className="container" style={{padding:'2rem 0'}}>
        <h2 style={{margin:'0 0 1rem'}}>Featured</h2>
        <div className="grid grid-3">

          <article className="card">
            <h3>White Sneakers</h3>
            <p>₦32,000</p>
          </article>

          <article className="card">
            <h3>Wireless Earbuds</h3>
            <p>₦18,000</p>
          </article>

          <article className="card">
            <h3>Backpack</h3>
            <p>₦25,000</p>
          </article>
        </div>
      </section>

      <footer style={{borderTop:'1px solid var(--border)'}}>
        <div className="container" style={{padding:'1.5rem 0', display:'flex', justifyContent:'space-between'}}>

          <span>Copyright © {new Date().getFullYear()} Codemande for Lulu Stores</span>
          
          <span style={{display:'flex', gap:'.8rem'}}>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Facebook">📘</a>
          </span>
          
        </div>
      </footer>
    </>
  )
}
