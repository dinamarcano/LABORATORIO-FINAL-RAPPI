require('dotenv').config({ path: './.env' });
console.log("TIPO DB_URL:", typeof process.env.DB_URL);
console.log("VALOR DB_URL:", process.env.DB_URL);
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/stores', require('./routes/stores'));
app.use('/products', require('./routes/products'));
app.use('/orders', require('./routes/orders'));


app.get('/', (req, res) => {
  res.send('API funcionando chamo');
});
 

const db = require('./db');

app.get('/test-db', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
    process.env.DB_URL = "postgresql://postgres:vqfDi0dU5waj7KXa@db.fbgdbziywknrmcfukejt.supabase.co:5432/postgres";

console.log("TIPO DB_URL:", typeof process.env.DB_URL);
console.log("VALOR DB_URL:", process.env.DB_URL);
  console.log('Servidor en http://localhost:3000');
  console.log("ENV:", process.env.DB_URL);
});