// EXERCÍCIOS 16-20: Lógica avançada de empréstimos
const express = require('express');
const router = express.Router();
const db = require('../db/connection');
const authMiddleware = require('../middleware/authMiddleware');

// EXERCÍCIO 16: Emprestar livro (privada)
router.post('/livros/:id/emprestar', authMiddleware, async (req, res) => {
  try {
    const livroId = req.params.id;
    const usuarioId = req.usuario.id;
    
    const emprestimoAtivo = await db('emprestimos')
      .where({ livro_id: livroId })
      .whereNull('data_devolucao')
      .first();
    
    if (emprestimoAtivo) {
      return res.status(409).json({ mensagem: 'Este livro já está emprestado.' });
    }
    
    await db('emprestimos').insert({
      usuario_id: usuarioId,
      livro_id: livroId,
      data_emprestimo: new Date().toISOString()
    });
    
    res.status(201).json({ mensagem: 'Empréstimo registrado com sucesso!' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 17: Devolver livro (privada)
router.post('/livros/:id/devolver', authMiddleware, async (req, res) => {
  try {
    const livroId = req.params.id;
    const usuarioId = req.usuario.id;
    
    const emprestimo = await db('emprestimos')
      .where({
        livro_id: livroId,
        usuario_id: usuarioId
      })
      .whereNull('data_devolucao')
      .first();
    
    if (!emprestimo) {
      return res.status(404).json({ mensagem: 'Empréstimo não encontrado.' });
    }
    
    await db('emprestimos')
      .where({ id: emprestimo.id })
      .update({ data_devolucao: new Date().toISOString() });
    
    res.status(200).json({ mensagem: 'Devolução registrada com sucesso!' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 18: Listar empréstimos ativos (pública)
router.get('/emprestimos/ativos', async (req, res) => {
  try {
    const emprestimos = await db('emprestimos')
      .join('livros', 'emprestimos.livro_id', 'livros.id')
      .join('usuarios', 'emprestimos.usuario_id', 'usuarios.id')
      .whereNull('emprestimos.data_devolucao')
      .select(
        'livros.titulo',
        'usuarios.email',
        'emprestimos.data_emprestimo'
      );
    
    res.status(200).json(emprestimos);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 19: Meus empréstimos (privada)
router.get('/meus-emprestimos', authMiddleware, async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    
    const emprestimos = await db('emprestimos')
      .join('livros', 'emprestimos.livro_id', 'livros.id')
      .where({ 'emprestimos.usuario_id': usuarioId })
      .whereNull('emprestimos.data_devolucao')
      .select('livros.titulo', 'livros.autor', 'emprestimos.data_emprestimo');
    
    res.status(200).json(emprestimos);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 20: Histórico de empréstimos de um livro (pública)
router.get('/livros/:id/historico', async (req, res) => {
  try {
    const livroId = req.params.id;
    
    const historico = await db('emprestimos')
      .join('usuarios', 'emprestimos.usuario_id', 'usuarios.id')
      .where({ 'emprestimos.livro_id': livroId })
      .select(
        'usuarios.email',
        'emprestimos.data_emprestimo',
        'emprestimos.data_devolucao'
      );
    
    res.status(200).json(historico);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

module.exports = router;