
const express = require('express');
require('dotenv').config();

// --- Rotas ---
const authRoutes = require('./auth/routes/auth');
const livrosRoutes = require('./routes/livros.js');
const clientesRoutes = require('./routes/clientes.js');
const usuariosRoutes = require('./routes/usuarios.js');
const emprestimosRoutes = require('./routes/emprestimos.js');

const app = express();
app.use(express.json());

// --- Endpoints ---
app.use('/api', authRoutes); // Autenticação (login, register)
app.use('/livros', livrosRoutes);
app.use('/clientes', clientesRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/emprestimos', emprestimosRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API da Biblioteca rodando em http://localhost:${PORT}`);
});
