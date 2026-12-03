const express = require('express');
const pool = require('./db');
const { idValide } = require('./validators');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.get('/users/:id', async (req, res) => {
  if (!idValide(req.params.id)) return res.status(400).json({ erreur: 'id invalide' });
  const r = await pool.query('SELECT id, nom, email FROM users WHERE id = $1', [req.params.id]);
  if (r.rows.length === 0) return res.status(404).json({ erreur: 'introuvable' });
  res.json(r.rows[0]);
});

app.post('/users', async (req, res) => {
  const { nom, email } = req.body;
  if (!nom || !email) return res.status(400).json({ erreur: 'champs manquants' });
  const r = await pool.query(
    'INSERT INTO users(nom, email) VALUES ($1, $2) RETURNING id, nom, email', [nom, email]);
  res.status(201).json(r.rows[0]);
});

app.post('/login', (req, res) => {
  const { user, password } = req.body;
  if (user === 'admin' && password === 'admin123') return res.json({ ok: true });
  res.status(401).json({ ok: false });
});

module.exports = app;
