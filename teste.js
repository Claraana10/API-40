import express from 'express';
const api= express();

api.get('/', (req, res) => {
  res.send('API funcionando!');
});

api.listen(3000, () => {
  console.log('Servidor teste rodando na porta 3000');
});