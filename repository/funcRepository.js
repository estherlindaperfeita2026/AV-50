const db = require('../server/db');

const listar = () => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM funcionario', (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

const cadastrar = (funcionario) => {
  return new Promise((resolve, reject) => {
    const { nome, cpf, funcao } = funcionario;
    db.query(
      'INSERT INTO funcionario (nome, cpf, funcao) VALUES (?, ?, ?)',
      [nome, cpf, funcao],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

module.exports = { listar, cadastrar };