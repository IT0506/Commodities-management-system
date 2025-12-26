const express = require('express');
const path = require('path');

const authRoutes = require('./interfaces/routes/authRoutes.js');
const productRoutes = require('./interfaces/routes/productRoutes.js');

const app = express();
app.use(express.json());

// 1️⃣ API routes first
app.use('/auth', authRoutes);
app.use('/products', productRoutes);

// 2️⃣ Serve frontend static files
app.use(express.static(path.join(__dirname, 'public')));

// 3️⃣ Serve index.html for frontend routes (catch-all)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Optional: API health check
app.get('/api', (req, res) => {
  res.json({ message: 'Commodities Management System API is running' });
});

module.exports = app;
