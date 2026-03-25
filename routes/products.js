const express = require('express');
const router = express.Router();
const db = require('../db');

// CREAR PRODUCTO
router.post('/', async (req, res) => {
  const { name, price, storeId } = req.body;

  try {
    const result = await db.query(
      'INSERT INTO products(name, price, storeId) VALUES($1,$2,$3) RETURNING *',
      [name, price, storeId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// VER PRODUCTOS DE UNA TIENDA
router.get('/store/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query(
      'SELECT * FROM products WHERE storeId=$1',
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;