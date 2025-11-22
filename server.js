// EXERCÍCIO 10: Servidor principal com helmet e cors
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const usuarioRoutes = require('./routes/usuarioRoutes');
const livroRoutes = require('./routes/livroRoutes');
const emprestimoRoutes = require('./routes/emprestimoRoutes');
const integracaoRoutes = require('./routes/integracaoRoutes');

const app = express();
const port = 3000;

// Middlewares de segurança
app.use(helmet());
app.use(cors());

// Middleware de JSON
app.use(express.json());

// Rotas
app.use('/usuarios', usuarioRoutes);
app.use('/livros', livroRoutes);
app.use('/', emprestimoRoutes);
app.use('/', integracaoRoutes);

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});