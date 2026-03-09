const express = require('express');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware para JSON (essencial para receber o body da requisição)
app.use(express.json());

// Rotas
app.use('/order', orderRoutes);

// Rota de saúde (opcional, mas boa prática)
app.get('/', (req, res) => res.send('API de Pedidos Rodando 🚀'));

module.exports = app;