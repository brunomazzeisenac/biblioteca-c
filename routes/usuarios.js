const express = require('express');
const bcrypt = require('bcryptjs');
const { usuarios } = require('../data/db');

const router = express.Router();

// Função para remover a senha dos objetos de usuário
const omitPassword = (user) => {
    const { senha, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

// GET (Read) - Listar todos os usuários
router.get('/', (req, res) => {
  res.json(usuarios.map(omitPassword));
});

// GET (Read) - Obter um usuário por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const usuario = usuarios.find(u => u.id === parseInt(id, 10));
  if (!usuario) {
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }
  res.json(omitPassword(usuario));
});

// POST (Create) - Cadastrar um novo usuário
router.post('/', async (req, res) => {
  const { nome, email, senha, tipo } = req.body;
  if (!nome || !email || !senha || !tipo) {
    return res.status(400).json({ message: 'Todos os campos (nome, email, senha, tipo) são obrigatórios.' });
  }

  const emailExistente = usuarios.some(u => u.email === email);
  if (emailExistente) {
    return res.status(409).json({ message: 'Email já cadastrado.' });
  }

  const hash = await bcrypt.hash(senha, 10);
  const novoId = usuarios.length ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
  const novoUsuario = {
    id: novoId,
    nome,
    email,
    senha: hash,
    tipo: tipo || 'usuario'
  };

  usuarios.push(novoUsuario);
  res.status(201).json(omitPassword(novoUsuario));
});

// PUT (Update) - Atualizar um usuário por ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, email, senha, tipo } = req.body;

  const usuarioIndex = usuarios.findIndex(u => u.id === parseInt(id, 10));
  if (usuarioIndex === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  if (!nome || !email || !tipo) {
    return res.status(400).json({ message: 'Campos (nome, email, tipo) são obrigatórios.' });
  }

  const emailExistente = usuarios.some(u => u.email === email && u.id !== parseInt(id, 10));
  if (emailExistente) {
    return res.status(409).json({ message: 'Email já pertence a outro usuário.' });
  }

  const usuarioAtualizado = {
    ...usuarios[usuarioIndex],
    nome,
    email,
    tipo
  };

  // Se uma nova senha for fornecida, atualiza o hash
  if (senha) {
    usuarioAtualizado.senha = await bcrypt.hash(senha, 10);
  }

  usuarios[usuarioIndex] = usuarioAtualizado;
  res.json(omitPassword(usuarioAtualizado));
});

// DELETE (Delete) - Deletar um usuário por ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const usuarioIndex = usuarios.findIndex(u => u.id === parseInt(id, 10));
  if (usuarioIndex === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  usuarios.splice(usuarioIndex, 1);
  res.status(204).send(); // No Content
});

module.exports = router;
