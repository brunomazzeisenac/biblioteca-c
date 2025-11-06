const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ mensagem: 'Token não fornecido' });

  jwt.verify(token, process.env.JWT_SECRET, (err, usuario) => {
    if (err) return res.status(403).json({ mensagem: 'Token inválido' });
    // payload deve conter { id, perfil }
    req.usuario = usuario;
    next();
  });
};
