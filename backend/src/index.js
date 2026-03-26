
const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/db'); 
const controller = require('./controller/DesenvolvedorController');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/register', (req, res) => controller.register(req, res));
app.post('/login', (req, res) => controller.login(req, res));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});