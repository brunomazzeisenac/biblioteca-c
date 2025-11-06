const bcrypt = require('bcryptjs');

const senhaHash = bcrypt.hashSync('123456', 10);

module.exports = [
    { id: 1, email: 'admin@teste.com', senha: senhaHash, perfil: 'admin' },
    { id: 2, email: 'user@teste.com', senha: senhaHash, perfil: 'usuario' }
];
