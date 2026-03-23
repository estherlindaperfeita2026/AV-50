const express = require('express');
const router = express.Router();
const repository = require('../repository/funcRepository');

// Rota para listar todos os funcionários
router.get('/funcionarios', async (req, res) => {
  try {
    const dados = await repository.listar();
    res.json(dados);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar funcionários' });
  }
});

// Rota para cadastrar um novo funcionário
router.post('/funcionarios', async (req, res) => {
  try {
    const funcionario = req.body; // { nome, cpf, funcao }
    await repository.cadastrar(funcionario);
    res.status(201).json({ mensagem: 'Funcionário cadastrado!' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao cadastrar funcionário' });
  }
});

module.exports = router;