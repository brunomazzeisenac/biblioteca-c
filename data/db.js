const bcrypt = require('bcryptjs');

// --- Constantes e Dados Iniciais ---

const senhaHash = bcrypt.hashSync('123456', 10);
const VALOR_MULTA_DIA = 1.00;

// --- Modelos de Dados ---

/**
 * @typedef {Object} Usuario
 * @property {number} id
 * @property {string} nome
 * @property {string} email
 * @property {string} senha
 * @property {'admin'|'usuario'} tipo
 */
/** @type {Usuario[]} */
const usuarios = [
    {
        id: 1,
        nome: 'Administrador',
        email: 'admin@teste.com',
        senha: senhaHash,
        tipo: 'admin'
    }
];

/**
 * @typedef {Object} Cliente
 * @property {number} id
 * @property {string} nome
 * @property {string} telefone
 * @property {string} email
 */
/** @type {Cliente[]} */
const clientes = [
    {
        id: 1,
        nome: 'Bruno Medeiros',
        telefone: '11999998888',
        email: 'bruno@example.com'
    }
];

/**
 * @typedef {Object} Livro
 * @property {number} id
 * @property {string} titulo
 * @property {string} autor
 * @property {string} isbn
 * @property {number} ano
 * @property {string} fotoCapa
 * @property {'Disponível'|'Emprestado'} status
 */
/** @type {Livro[]} */
const livros = [
    {
        id: 1,
        titulo: 'O Senhor dos Anéis',
        autor: 'J.R.R. Tolkien',
        isbn: '978-0618640157',
        ano: 1954,
        fotoCapa: 'url_da_foto_1',
        status: 'Disponível'
    },
    {
        id: 2,
        titulo: 'O Hobbit',
        autor: 'J.R.R. Tolkien',
        isbn: '978-0618260300',
        ano: 1937,
        fotoCapa: 'url_da_foto_2',
        status: 'Disponível'
    }
];

/**
 * @typedef {Object} Emprestimo
 * @property {number} id
 * @property {number} idCliente
 * @property {number} idLivro
 * @property {string} dataEmprestimo - Formato ISO (YYYY-MM-DD)
 * @property {string} dataDevolucaoFinal - Formato ISO (YYYY-MM-DD)
 * @property {string|null} dataDevolucaoUsuario - Formato ISO (YYYY-MM-DD)
 */
/** @type {Emprestimo[]} */
const emprestimos = [];


module.exports = {
    usuarios,
    clientes,
    livros,
    emprestimos,
    VALOR_MULTA_DIA
};
