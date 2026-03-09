require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const orderRoutes = require('./src/routes/orderRoutes');

const app = express();
app.use(express.json());

// Conexão com Banco
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("🔥 MongoDB conectado!"))
    .catch(err => console.error("❌ Erro:", err));

// Rotas
app.use('/order', orderRoutes);

app.listen(process.env.PORT, () => console.log(`🚀 Servidor na porta ${process.env.PORT}`));