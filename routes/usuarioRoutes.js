// EXERCÍCIOS 6, 7 e 9: Rotas de usuários
const express = require('express');
const router = express.Router();
const db = require('../db/connection');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');

// EXERCÍCIO 6: Rota de cadastro com bcrypt
router.post('/cadastro', async (req, res) => {
  try {
    const { email, senha } = req.body;
    
    if (!email || !senha) {
      return res.status(400).json({ mensagem: 'Email e senha são obrigatórios.' });
    }
    
    const saltRounds = 10;
    const hashSenha = await bcrypt.hash(senha, saltRounds);
    
    const [novoUsuario] = await db('usuarios')
      .insert({ email, senha: hashSenha })
      .returning(['id', 'email']);
    
    res.status(201).json(novoUsuario);
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ mensagem: 'Este email já está em uso.' });
    }
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 7: Rota de login com JWT
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;
    
    if (!email || !senha) {
      return res.status(400).json({ mensagem: 'Email e senha são obrigatórios.' });
    }
    
    const usuario = await db('usuarios').where({ email }).first();
    
    if (!usuario) {
      return res.status(401).json({ mensagem: 'Credenciais inválidas.' });
    }
    
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    
    if (!senhaCorreta) {
      return res.status(401).json({ mensagem: 'Credenciais inválidas.' });
    }
    
    const payload = { id: usuario.id, email: usuario.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    
    res.status(200).json({ mensagem: 'Login bem-sucedido!', token: token });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 9: Rota de perfil (privada)
router.get('/perfil', authMiddleware, async (req, res) => {
  try {
    res.status(200).json(req.usuario);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

module.exports = router;