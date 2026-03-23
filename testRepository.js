const repository = require('./repository/funcRepository');

(async () => {
  try {
    await repository.cadastrar({ nome: 'Teste', cpf: '123.456.789-00', funcao: 'Dev' });
    const funcionarios = await repository.listar();
    console.log(funcionarios);
  } catch (err) {
    console.error(err);
  }

});
console.log("Teste funcionando");