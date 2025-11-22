// EXERCÍCIOS 11-15: CRUD de livros
const express = require('express');
const router = express.Router();
const db = require('../db/connection');
const authMiddleware = require('../middleware/authMiddleware');

// EXERCÍCIO 11: Cadastrar livro (privada)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { titulo, autor } = req.body;
    
    if (!titulo || !autor) {
      return res.status(400).json({ mensagem: 'Título e autor são obrigatórios.' });
    }
    
    const [novoLivro] = await db('livros')
      .insert({ titulo, autor })
      .returning(['id', 'titulo', 'autor']);
    
    res.status(201).json(novoLivro);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 12: Listar todos os livros (pública)
router.get('/', async (req, res) => {
  try {
    const livros = await db('livros').select('*');
    res.status(200).json(livros);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 13: Buscar livros por termo (pública)
router.get('/buscar', async (req, res) => {
  try {
    const { termo } = req.query;
    
    if (!termo) {
      return res.status(400).json({ mensagem: 'O parâmetro "termo" é obrigatório.' });
    }
    
    const livros = await db('livros')
      .where('titulo', 'like', `%${termo}%`)
      .select('*');
    
    res.status(200).json(livros);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 14: Atualizar livro (privada)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor } = req.body;
    
    const updated = await db('livros')
      .where({ id })
      .update({ titulo, autor });
    
    if (updated === 0) {
      return res.status(404).json({ mensagem: 'Livro não encontrado.' });
    }
    
    res.status(200).json({ mensagem: 'Livro atualizado com sucesso!' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 15: Deletar livro (privada)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await db('livros').where({ id }).del();
    
    if (deleted === 0) {
      return res.status(404).json({ mensagem: 'Livro não encontrado.' });
    }
    
    res.status(200).json({ mensagem: 'Livro deletado com sucesso!' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

module.exports = router;