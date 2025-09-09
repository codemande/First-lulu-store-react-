import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'lulu-server' }));

// Temporary in-memory products so the frontend has something to render today:
const products = [
  { id: 1, name: 'White Sneakers', price: 32000, image: 'placeholder-sneakers', slug: 'white-sneakers' },
  { id: 2, name: 'Wireless Earbuds', price: 18000, image: 'placeholder-earbuds', slug: 'wireless-earbuds' },
];

app.get('/api/products', (req, res) => {
  const q = (req.query.query || '').toLowerCase();
  const filtered = q ? products.filter(p => p.name.toLowerCase().includes(q)) : products;
  res.json(filtered);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));