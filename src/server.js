// src/server.js
require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const { connectDB } = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Health
app.get('/info', (req, res) => res.json({ name: 'SGIPE API', version: '1.0.0', status: 'ok' }));

// Rutas
app.use('/api/auth',     require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes')); // <— con punto

const PORT = process.env.PORT || 3000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`✅ Servidor escuchando en http://localhost:${PORT}`));
});
