import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import pool from './db.js';


dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'lulu-server' }));

// Temporary in-memory products so the frontend has something to render today:
// const products = [
//   { id: 1, name: 'White Sneakers', price: 32000, image: 'placeholder-sneakers', slug: 'white-sneakers' },
//   { id: 2, name: 'Wireless Earbuds', price: 18000, image: 'placeholder-earbuds', slug: 'wireless-earbuds' },
// ];

app.get('/api/products',  async(req, res) => {
  try {
    const q = (req.query.query || '').toLowerCase();
    let result;
    if(q){
      result = await pool.query(
        "SELECT * FROM products WHERE LOWER(name) LIKE $1",
        [`%${q}%`]
      );
    } else {
      result = await pool.query("SELECT * FROM products ORDER BY id DESC");
    }
    res.json(result.rows);
  } catch (err){
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// Get single product by slug
app.get('/api/products/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const result = await pool.query(
      "SELECT * FROM products WHERE slug = $1",
      [slug]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));