import express from 'express';
import cors from 'cors';
import pg from 'pg';
import process from 'node:process';

const { Pool } = pg;
const app = express();
const PORT = Number(process.env.PORT || 5000);
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    })
  : null;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));

const staticProjects = [
  {
    name: 'Northbound Logistics',
    category: 'Web Applications',
    desc: 'Fleet management dashboard with real-time tracking, route optimization, and driver coordination for a regional freight company.',
    mediaUrl: '',
    mediaAlt: 'Northbound Logistics fleet management dashboard',
  },
  {
    name: 'Aurelia Skincare',
    category: 'Graphic Design',
    desc: 'Full brand identity system including logo, packaging design, social media templates, and retail signage for a luxury skincare line.',
    mediaUrl: '',
    mediaAlt: 'Aurelia Skincare brand identity and packaging',
  },
  {
    name: 'Pulse CRM Sync',
    category: 'AI Automation',
    desc: 'Custom workflow connecting CRM, email marketing, and billing systems with real-time data synchronization.',
    mediaUrl: '',
    mediaAlt: 'Pulse CRM Sync automation workflow',
  },
];

app.get('/api/health', async (_req, res) => {
  if (!pool) return res.json({ status: 'ok', database: 'not configured' });

  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.get('/api/portfolio', async (_req, res) => {
  if (!pool) return res.json(staticProjects);

  try {
    const { rows } = await pool.query(
      'SELECT name, category, description AS desc, media_url AS "mediaUrl", media_alt AS "mediaAlt", hue FROM portfolio_projects WHERE published = TRUE ORDER BY sort_order ASC, created_at DESC'
    );
    res.json(rows.length ? rows : staticProjects);
  } catch (error) {
    console.error('Portfolio query failed:', error.message);
    res.json(staticProjects);
  }
});

// API route for contact form submissions
app.post('/api/contact', (req, res) => {
  const { name, email, service, message } = req.body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ status: 'error', message: 'Name, email, and message are required.' });
  }

  if (!pool) {
    return res.status(503).json({ status: 'error', message: 'Contact service is not configured.' });
  }

  pool.query(
    'INSERT INTO contact_submissions (name, email, service, message) VALUES ($1, $2, $3, $4) RETURNING id, created_at',
    [name.trim(), email.trim(), service?.trim() || null, message.trim()]
  )
    .then(({ rows }) => res.status(201).json({ status: 'success', submission: rows[0] }))
    .catch((error) => {
      console.error('Contact submission failed:', error.message);
      res.status(500).json({ status: 'error', message: 'Unable to save your message right now.' });
    });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});