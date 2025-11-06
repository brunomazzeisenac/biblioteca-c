const express = require('express');
const { livros } = require('../data/db');

const router = express.Router();

// GET (Read) - Listar todos os livros
router.get('/', (req, res) => {
  res.json(livros);
});

// GET (Read) - Obter um livro por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const livro = livros.find(l => l.id === parseInt(id, 10));
  if (!livro) {
    return res.status(404).json({ message: 'Livro não encontrado.' });
  }
  res.json(livro);
});

// POST (Create) - Cadastrar um novo livro
router.post('/', (req, res) => {
  const { titulo, autor, isbn, ano, fotoCapa } = req.body;
  if (!titulo || !autor || !isbn || !ano) {
    return res.status(400).json({ message: 'Todos os campos (título, autor, isbn, ano) são obrigatórios.' });
  }

  const novoId = livros.length ? Math.max(...livros.map(l => l.id)) + 1 : 1;
  const novoLivro = {
    id: novoId,
    titulo,
    autor,
    isbn,
    ano,
    fotoCapa: fotoCapa || '',
    status: 'Disponível'
  };

  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

// PUT (Update) - Atualizar um livro por ID
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, autor, isbn, ano, fotoCapa, status } = req.body;

  const livroIndex = livros.findIndex(l => l.id === parseInt(id, 10));
  if (livroIndex === -1) {
    return res.status(404).json({ message: 'Livro não encontrado.' });
  }

  if (!titulo || !autor || !isbn || !ano || !status) {
    return res.status(400).json({ message: 'Todos os campos (título, autor, isbn, ano, status) são obrigatórios.' });
  }

  const livroAtualizado = {
    ...livros[livroIndex],
    titulo,
    autor,
    isbn,
    ano,
    fotoCapa: fotoCapa || livros[livroIndex].fotoCapa,
    status
  };

  livros[livroIndex] = livroAtualizado;
  res.json(livroAtualizado);
});

// DELETE (Delete) - Deletar um livro por ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const livroIndex = livros.findIndex(l => l.id === parseInt(id, 10));
  if (livroIndex === -1) {
    return res.status(404).json({ message: 'Livro não encontrado.' });
  }

  livros.splice(livroIndex, 1);
  res.status(204).send(); // No Content
});

module.exports = router;
