import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import pool from './db.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// ====== ADMIN AUTH SETUP ======
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;

// Admin login
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });

    res.cookie('adminToken', token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: false
    });

    return res.json({ token });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});

// Admin logout
app.post('/api/admin/logout', (req, res) => {
  res.clearCookie('adminToken');
  res.json({ success: true });
});

// Middleware to protect admin-only routes
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.split(' ')[1] || req.cookies.adminToken;

  if (!token) {
    return res.status(403).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') throw new Error();
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Not authorized' });
  }
}

// ====== ROUTES ======

// Health check
app.get('/api/health', (req, res) =>
  res.json({ ok: true, service: 'lulu-server' })
);

// --------- ADD: Admin dashboard (token verification) ----------
app.get('/api/admin/dashboard', requireAdmin, (req, res) => {
  // Simple response to validate token on frontend
  res.json({ ok: true, admin: true });
});
// -------------------------------------------------------------

// ---------- PRODUCTS ----------
app.get('/api/products', async (req, res) => {
  try {
    const q = (req.query.query || '').toLowerCase();
    let result;
    if (q) {
      result = await pool.query(
        'SELECT * FROM products WHERE LOWER(name) LIKE $1',
        [`%${q}%`]
      );
    } else {
      result = await pool.query('SELECT * FROM products ORDER BY id DESC');
    }
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching products', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.get('/api/products/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const result = await pool.query(
      'SELECT * FROM products WHERE slug = $1',
      [slug]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching product', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.post('/api/products', requireAdmin, async (req, res) => {
  try {
    const { name, price, image, description, slug } = req.body;
    const result = await pool.query(
      'INSERT INTO products (name, price, image, description, slug) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [name, price, image, description, slug]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating product', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.put('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, image, description, slug } = req.body;
    const result = await pool.query(
      'UPDATE products SET name=$1, price=$2, image=$3, description=$4, slug=$5 WHERE id=$6 RETURNING *',
      [name, price, image, description, slug, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating product', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.delete('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM products WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting product', err);
    res.status(500).json({ error: 'server error' });
  }
});

// ---------- ORDERS ----------
app.post('/api/orders', async (req, res) => {
  try {
    const { user_id, status, total_amount, shipping_option, tracking_ref } = req.body;

    if (!user_id || !status || !total_amount || !shipping_option || !tracking_ref) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const result = await pool.query(
      `INSERT INTO orders (user_id, status, total_amount, shipping_option, tracking_ref)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [user_id, status, total_amount, shipping_option, tracking_ref]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating order', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.get('/api/orders', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, user_id, status, total_amount, shipping_option, tracking_ref, created_at
       FROM orders
       ORDER BY created_at DESC`
    );

    const orders = result.rows.map(o => ({
      ref: o.tracking_ref || o.id,
      name: `User #${o.user_id}`,
      total: o.total_amount,
      status: o.status,
      shipping: o.shipping_option,
      created_at: o.created_at,
      items: []
    }));

    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.put('/api/orders/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, shipping_option, tracking_ref } = req.body;

    const result = await pool.query(
      `UPDATE orders 
       SET status=$1, shipping_option=$2, tracking_ref=$3 
       WHERE id=$4 
       RETURNING *`,
      [status, shipping_option, tracking_ref, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating order', err);
    res.status(500).json({ error: 'server error' });
  }
});

app.delete('/api/orders/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM orders WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting order', err);
    res.status(500).json({ error: 'server error' });
  }
});

// ====== START SERVER ======
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`API running on http://localhost:${PORT}`)
);
