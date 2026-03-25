const express = require('express');
const router = express.Router();
const db = require('../db');

// VER TODAS LAS TIENDAS
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM stores');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ABRIR / CERRAR TIENDA
router.patch('/:id/open', async (req, res) => {
  const { id } = req.params;
  const { isOpen } = req.body;

  try {
    const result = await db.query(
      'UPDATE stores SET isOpen=$1 WHERE id=$2 RETURNING *',
      [isOpen, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;