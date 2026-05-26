const express = require('express');

const cors = require('cors');

require('dotenv').config();

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Servidor rodando com sucesso!',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:${PORT}')
});