const mysql = require('mysql2');
require('dotenv').config();

// Cria a conexão usando as variáveis do .env
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',   // Host do MySQL
  user: process.env.DB_USER || 'root',        // Usuário
  password: process.env.DB_PASSWORD || 'alunolab',    // Senha
  database: process.env.DB_NAME || 'empresa1', // Banco de dados
  port: process.env.DB_PORT || 3303          // Porta (padrão 3306)
});

// Testa a conexão
connection.connect((err) => {
  if (err) {
    console.error('Erro ao conectar no MySQL:', err);
    return;
  }
  console.log('Conectado ao MySQL!');
});

module.exports = connection;