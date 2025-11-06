const express = require('express');
const { clientes } = require('../data/db');

const router = express.Router();

// GET (Read) - Listar todos os clientes
router.get('/', (req, res) => {
  res.json(clientes);
});

// GET (Read) - Obter um cliente por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const cliente = clientes.find(c => c.id === parseInt(id, 10));
  if (!cliente) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }
  res.json(cliente);
});

// POST (Create) - Cadastrar um novo cliente
router.post('/', (req, res) => {
  const { nome, telefone, email } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ message: 'Nome e email são obrigatórios.' });
  }

  const emailExistente = clientes.some(c => c.email === email);
  if (emailExistente) {
    return res.status(409).json({ message: 'Email já cadastrado.' });
  }

  const novoId = clientes.length ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
  const novoCliente = {
    id: novoId,
    nome,
    telefone: telefone || '',
    email
  };

  clientes.push(novoCliente);
  res.status(201).json(novoCliente);
});

// PUT (Update) - Atualizar um cliente por ID
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { nome, telefone, email } = req.body;

  const clienteIndex = clientes.findIndex(c => c.id === parseInt(id, 10));
  if (clienteIndex === -1) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }

  if (!nome || !email) {
    return res.status(400).json({ message: 'Nome e email são obrigatórios.' });
  }

  const emailExistente = clientes.some(c => c.email === email && c.id !== parseInt(id, 10));
  if (emailExistente) {
    return res.status(409).json({ message: 'Email já pertence a outro cliente.' });
  }

  const clienteAtualizado = {
    ...clientes[clienteIndex],
    nome,
    telefone: telefone || clientes[clienteIndex].telefone,
    email
  };

  clientes[clienteIndex] = clienteAtualizado;
  res.json(clienteAtualizado);
});

// DELETE (Delete) - Deletar um cliente por ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const clienteIndex = clientes.findIndex(c => c.id === parseInt(id, 10));
  if (clienteIndex === -1) {
    return res.status(404).json({ message: 'Cliente não encontrado.' });
  }

  clientes.splice(clienteIndex, 1);
  res.status(204).send(); // No Content
});

module.exports = router;
