const express = require('express');
const router = express.Router();
const db = require('../db');

// REGISTER
router.post('/register', async (req, res) => {
  const { name, email, password, role, storeName } = req.body;

  try {
    const result = await db.query(
      'INSERT INTO users(name, email, password, role) VALUES($1,$2,$3,$4) RETURNING *',
      [name, email, password, role]
    );

    const user = result.rows[0];

    // si es tienda, crear store automáticamente
    if (role === 'store') {
      await db.query(
        'INSERT INTO stores(name, userId) VALUES($1,$2)',
        [storeName, user.id]
      );
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await db.query(
      'SELECT * FROM users WHERE email=$1 AND password=$2',
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;