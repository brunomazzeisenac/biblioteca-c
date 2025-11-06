const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { usuario } = require('../../data/db'); // Alterado para usar o db unificado

exports.login = async (req, res) => {
    const { email, senha } = req.body;
    const user = usuario.find(u => u.email === email); // Alterado de 'users' para 'usuario' e 'usuario' para 'user'
    if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

    const senhaValida = await bcrypt.compare(senha, user.senha);
    if (!senhaValida) return res.status(401).json({ mensagem: 'Senha inválida' });

    const token = jwt.sign({ id: user.id, perfil: user.perfil }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
};

exports.perfil = (req, res) => {
    res.json({ mensagem: 'Perfil do usuário', usuario: req.usuario });
};

exports.admin = (req, res) => {
    res.json({ mensagem: 'Área administrativa', usuario: req.usuario });
};

// Registrar novo usuário
exports.register = async (req, res) => {
    try {
        const { nome, email, senha, perfil } = req.body;
        if (!nome || !email || !senha) return res.status(400).json({ mensagem: 'Nome, email e senha são obrigatórios' });

        const existente = usuario.find(u => u.email === email);
        if (existente) return res.status(409).json({ mensagem: 'Usuário já existe' });

        const hash = await bcrypt.hash(senha, 10);
        const novoId = usuario.length ? Math.max(...usuario.map(u => u.id)) + 1 : 1;
        
        const novoUsuario = { 
            id: novoId, 
            nome,
            email, 
            senha: hash, 
            perfil: perfil || 'usuario',
            foto: '',
            qrcode: ''
        };
        usuario.push(novoUsuario);

        const token = jwt.sign({ id: novoUsuario.id, perfil: novoUsuario.perfil }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(201).json({ token, userId: novoUsuario.id });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ mensagem: 'Erro ao registrar usuário' });
    }
};
