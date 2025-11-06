const express = require('express');
const { emprestimos, clientes, livros, VALOR_MULTA_DIA } = require('../data/db');

const router = express.Router();

// --- Funções Auxiliares ---

const calcularAtrasoEMulta = (emprestimo) => {
    const hoje = new Date();
    const dataDevolucaoFinal = new Date(emprestimo.dataDevolucaoFinal);
    let dataDevolucao = emprestimo.dataDevolucaoUsuario ? new Date(emprestimo.dataDevolucaoUsuario) : hoje;

    let atraso = false;
    let multa = 0;

    if (dataDevolucao > dataDevolucaoFinal) {
        atraso = true;
        const diffTime = Math.abs(dataDevolucao - dataDevolucaoFinal);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        multa = diffDays * VALOR_MULTA_DIA;
    }

    return { ...emprestimo, atraso, multa };
};

// --- Rotas CRUD ---

// GET (Read) - Listar todos os empréstimos
router.get('/', (req, res) => {
    const emprestimosComCalculo = emprestimos.map(calcularAtrasoEMulta);
    res.json(emprestimosComCalculo);
});

// GET (Read) - Obter um empréstimo por ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const emprestimo = emprestimos.find(e => e.id === parseInt(id, 10));
    if (!emprestimo) {
        return res.status(404).json({ message: 'Empréstimo não encontrado.' });
    }
    res.json(calcularAtrasoEMulta(emprestimo));
});

// POST (Create) - Criar um novo empréstimo
router.post('/', (req, res) => {
    const { idCliente, idLivro, dataDevolucaoFinal } = req.body;

    if (!idCliente || !idLivro || !dataDevolucaoFinal) {
        return res.status(400).json({ message: 'idCliente, idLivro e dataDevolucaoFinal são obrigatórios.' });
    }

    const cliente = clientes.find(c => c.id === idCliente);
    if (!cliente) return res.status(404).json({ message: 'Cliente não encontrado.' });

    const livro = livros.find(l => l.id === idLivro);
    if (!livro) return res.status(404).json({ message: 'Livro não encontrado.' });

    if (livro.status !== 'Disponível') {
        return res.status(400).json({ message: 'Livro não está disponível para empréstimo.' });
    }

    // Atualiza o status do livro
    livro.status = 'Emprestado';

    const novoId = emprestimos.length ? Math.max(...emprestimos.map(e => e.id)) + 1 : 1;
    const novoEmprestimo = {
        id: novoId,
        idCliente,
        idLivro,
        dataEmprestimo: new Date().toISOString().split('T')[0], // Data de hoje
        dataDevolucaoFinal,
        dataDevolucaoUsuario: null
    };

    emprestimos.push(novoEmprestimo);
    res.status(201).json(novoEmprestimo);
});

// PUT (Update) - Usado para registrar a devolução de um livro
router.put('/:id/devolver', (req, res) => {
    const { id } = req.params;

    const emprestimoIndex = emprestimos.findIndex(e => e.id === parseInt(id, 10));
    if (emprestimoIndex === -1) {
        return res.status(404).json({ message: 'Empréstimo não encontrado.' });
    }

    const emprestimo = emprestimos[emprestimoIndex];
    if (emprestimo.dataDevolucaoUsuario) {
        return res.status(400).json({ message: 'Este livro já foi devolvido.' });
    }

    const livro = livros.find(l => l.id === emprestimo.idLivro);
    if (livro) {
        livro.status = 'Disponível';
    }

    emprestimo.dataDevolucaoUsuario = new Date().toISOString().split('T')[0]; // Data de hoje

    res.json(calcularAtrasoEMulta(emprestimo));
});


// DELETE (Delete) - Deletar um empréstimo
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const emprestimoIndex = emprestimos.findIndex(e => e.id === parseInt(id, 10));
    if (emprestimoIndex === -1) {
        return res.status(404).json({ message: 'Empréstimo não encontrado.' });
    }

    // Antes de deletar, verificar se o livro foi devolvido
    const emprestimo = emprestimos[emprestimoIndex];
    if (!emprestimo.dataDevolucaoUsuario) {
        const livro = livros.find(l => l.id === emprestimo.idLivro);
        if (livro) {
            livro.status = 'Disponível';
        }
    }

    emprestimos.splice(emprestimoIndex, 1);
    res.status(204).send(); // No Content
});

module.exports = router;
