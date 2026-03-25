const express = require('express');
const router = express.Router();
const db = require('../db');


// 🛒 CREAR PEDIDO
router.post('/', async (req, res) => {
  const { consumerId, storeId, items } = req.body;

  try {
    const orderResult = await db.query(
      'INSERT INTO orders(consumerId, storeId) VALUES($1,$2) RETURNING *',
      [consumerId, storeId]
    );

    const order = orderResult.rows[0];

    for (let item of items) {
      await db.query(
        'INSERT INTO order_items(orderId, productId, quantity) VALUES($1,$2,$3)',
        [order.id, item.productId, item.quantity]
      );
    }

    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 👤 VER PEDIDOS DEL USUARIO
router.get('/my/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await db.query(
      'SELECT * FROM orders WHERE consumerId=$1',
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🏪 VER PEDIDOS DE UNA TIENDA
router.get('/store/:storeId', async (req, res) => {
  const { storeId } = req.params;

  try {
    const result = await db.query(
      'SELECT * FROM orders WHERE storeId=$1',
      [storeId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🛵 PEDIDOS DISPONIBLES (para delivery)
router.get('/available', async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM orders WHERE status='pending'"
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🛵 ACEPTAR PEDIDO
router.patch('/accept/:orderId', async (req, res) => {
  const { orderId } = req.params;
  const { deliveryId } = req.body;

  try {
    const result = await db.query(
      "UPDATE orders SET deliveryId=$1, status='accepted' WHERE id=$2 RETURNING *",
      [deliveryId, orderId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 📦 MARCAR COMO ENTREGADO
router.patch('/deliver/:orderId', async (req, res) => {
  const { orderId } = req.params;

  try {
    const result = await db.query(
      "UPDATE orders SET status='delivered' WHERE id=$1 RETURNING *",
      [orderId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;