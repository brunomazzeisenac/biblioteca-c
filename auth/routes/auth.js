const express = require('express');
const router = express.Router();
const { login, perfil, admin, register } = require('../controllers/authController');
const autenticarToken = require('../middleware/authMiddleware');
const verificarAdmin = require('../middleware/adminMiddleware');

router.post('/login', login);
router.post('/register', register);
router.get('/perfil', autenticarToken, perfil);
router.get('/admin', autenticarToken, verificarAdmin, admin);

module.exports = router;
