// EXERCÍCIOS 21-25: Integração com APIs externas
const express = require('express');
const router = express.Router();
const db = require('../db/connection');
const authMiddleware = require('../middleware/authMiddleware');
const axios = require('axios');

// EXERCÍCIO 21: Buscar endereço por CEP (pública)
router.get('/endereco/:cep', async (req, res) => {
  try {
    const { cep } = req.params;
    
    const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar CEP: ' + error.message });
  }
});

// EXERCÍCIO 22: Cadastrar livro por ISBN (privada)
router.post('/livros/isbn/:isbn', authMiddleware, async (req, res) => {
  try {
    const { isbn } = req.params;
    
    const response = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`
    );
    
    if (!response.data.items || response.data.items.length === 0) {
      return res.status(404).json({ mensagem: 'Livro não encontrado.' });
    }
    
    const bookInfo = response.data.items[0].volumeInfo;
    const titulo = bookInfo.title;
    const autor = bookInfo.authors ? bookInfo.authors[0] : 'Autor desconhecido';
    
    const [novoLivro] = await db('livros')
      .insert({ titulo, autor })
      .returning(['id', 'titulo', 'autor']);
    
    res.status(201).json(novoLivro);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 23: Dashboard financeiro (privada)
router.get('/dashboard/financeiro', authMiddleware, async (req, res) => {
  try {
    const [usd, eur, btc] = await Promise.all([
      axios.get('https://economia.awesomeapi.com.br/json/last/USD-BRL'),
      axios.get('https://economia.awesomeapi.com.br/json/last/EUR-BRL'),
      axios.get('https://economia.awesomeapi.com.br/json/last/BTC-BRL')
    ]);
    
    res.status(200).json({
      dolar: usd.data.USDBRL,
      euro: eur.data.EURBRL,
      bitcoin: btc.data.BTCBRL
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 24: Dashboard completo (privada)
router.get('/dashboard/completo', authMiddleware, async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    
    const [livrosEmprestados, cotacaoDolar, fatoAleatorio] = await Promise.all([
      db('emprestimos')
        .where({ usuario_id: usuarioId })
        .whereNull('data_devolucao')
        .count('id as total'),
      axios.get('https://economia.awesomeapi.com.br/json/last/USD-BRL'),
      axios.get('https://www.boredapi.com/api/activity')
    ]);
    
    res.status(200).json({
      total_livros_emprestados: livrosEmprestados[0].total,
      cotacao_dolar: cotacaoDolar.data.USDBRL,
      fato_aleatorio: fatoAleatorio.data
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

// EXERCÍCIO 25: Estatísticas do banco (pública)
router.get('/estatisticas', async (req, res) => {
  try {
    const [usuarios, livros, emprestimos] = await Promise.all([
      db('usuarios').count('id as total'),
      db('livros').count('id as total'),
      db('emprestimos').count('id as total')
    ]);
    
    res.status(200).json({
      total_usuarios: usuarios[0].total,
      total_livros: livros[0].total,
      total_emprestimos: emprestimos[0].total
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor: ' + error.message });
  }
});

module.exports = router;