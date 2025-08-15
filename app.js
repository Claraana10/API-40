import express from 'express';
const api = express();
api.use(express.json());

import { listarTimes, inserirTime, consultarTime, filtrarTimesPorNome, alterarTime, deletarTime} from './timesFutebolRepository.js';
import {  listarTrabalhos, inserirTrabalho, consultarTrabalho, filtrarTrabalhosPorNome, alterarTrabalho, deletarTrabalho} from './trabalhosMotosRepository.js';
import {listarPizza, inserirPizza, consultarPizza, filtrarPizzasPorNome, alterarPizza, deletarPizza} from './pizzaRepository.js';
import { listarSeries, inserirSerie, consultarSerie, filtrarSeriesPorNome, alterarSerie, deletarSerie} from './seriesRepository.js';
import { listarFilmes, inserirFilme, consultarFilme, filtrarFilmesPorNome, alterarFilme, deletarFilme} from './filmesRepository.js';
import {listarLivros, inserirLivro, consultarLivro, filtrarLivrosPorNome, alterarLivro, deletarLivro} from './livrosRepository.js';
import {listarCarros, inserirCarro, consultarCarro, filtrarCarrosPorModelo, alterarCarro, deletarCarro} from './carrosRepository.js';
import {listarClientes, inserirCliente, consultarCliente, filtrarClientesPorNome, alterarCliente, deletarCliente} from './clientesRepository.js';
import {listarProdutos, inserirProduto, consultarProduto, filtrarProdutosPorNome, alterarProduto, deletarProduto} from './produtosRepository.js';
import { listarVendas, inserirVenda, consultarVenda, filtrarVendasPorData, alterarVenda, deletarVenda} from './vendasRepository.js';

api.get('/times', async (req, res) => res.send(await listarTimes()));
api.get('/times/:id', async (req, res) => res.send(await consultarTime(req.params.id)));
api.get('/times/filtrar', async (req, res) => res.send(await filtrarTimesPorNome(req.query.nome)));
api.post('/times', async (req, res) => res.send({ id: await inserirTime(req.body) }));
api.put('/times/:id', async (req, res) => { await alterarTime(req.params.id, req.body); res.send(); });
api.delete('/times/:id', async (req, res) => { await deletarTime(req.params.id); res.send(); });


api.get('/trabalhos', async (req, res) => res.send(await listarTrabalhos()));
api.get('/trabalhos/:id', async (req, res) => res.send(await consultarTrabalho(req.params.id)));
api.get('/trabalhos/filtrar', async (req, res) => res.send(await filtrarTrabalhosPorNome(req.query.nome)));
api.post('/trabalhos', async (req, res) => res.send({ id: await inserirTrabalho(req.body) }));
api.put('/trabalhos/:id', async (req, res) => { await alterarTrabalho(req.params.id, req.body); res.send(); });
api.delete('/trabalhos/:id', async (req, res) => { await deletarTrabalho(req.params.id); res.send(); });


api.get('/pizza', async (req, res) => res.send(await listarPizza()));
api.get('/pizza/:id', async (req, res) => res.send(await consultarPizza(req.params.id)));
api.get('/pizza/filtrar', async (req, res) => res.send(await filtrarPizzasPorNome(req.query.nome)));
api.post('/pizza', async (req, res) => res.send({ id: await inserirPizza(req.body) }));
api.put('/pizza/:id', async (req, res) => { await alterarPizza(req.params.id, req.body); res.send(); });
api.delete('/pizza/:id', async (req, res) => { await deletarPizza(req.params.id); res.send(); });


api.get('/series', async (req, res) => res.send(await listarSeries()));
api.get('/series/:id', async (req, res) => res.send(await consultarSerie(req.params.id)));
api.get('/series/filtrar', async (req, res) => res.send(await filtrarSeriesPorNome(req.query.nome)));
api.post('/series', async (req, res) => res.send({ id: await inserirSerie(req.body) }));
api.put('/series/:id', async (req, res) => { await alterarSerie(req.params.id, req.body); res.send(); });
api.delete('/series/:id', async (req, res) => { await deletarSerie(req.params.id); res.send(); });


api.get('/filmes', async (req, res) => res.send(await listarFilmes()));
api.get('/filmes/:id', async (req, res) => res.send(await consultarFilme(req.params.id)));
api.get('/filmes/filtrar', async (req, res) => res.send(await filtrarFilmesPorNome(req.query.nome)));
api.post('/filmes', async (req, res) => res.send({ id: await inserirFilme(req.body) }));
api.put('/filmes/:id', async (req, res) => { await alterarFilme(req.params.id, req.body); res.send(); });
api.delete('/filmes/:id', async (req, res) => { await deletarFilme(req.params.id); res.send(); });


api.get('/livros', async (req, res) => res.send(await listarLivros()));
api.get('/livros/:id', async (req, res) => res.send(await consultarLivro(req.params.id)));
api.get('/livros/filtrar', async (req, res) => res.send(await filtrarLivrosPorNome(req.query.nome)));
api.post('/livros', async (req, res) => res.send({ id: await inserirLivro(req.body) }));
api.put('/livros/:id', async (req, res) => { await alterarLivro(req.params.id, req.body); res.send(); });
api.delete('/livros/:id', async (req, res) => { await deletarLivro(req.params.id); res.send(); });


api.get('/carros', async (req, res) => res.send(await listarCarros()));
api.get('/carros/:id', async (req, res) => res.send(await consultarCarro(req.params.id)));
api.get('/carros/filtrar', async (req, res) => res.send(await filtrarCarrosPorModelo(req.query.modelo)));
api.post('/carros', async (req, res) => res.send({ id: await inserirCarro(req.body) }));
api.put('/carros/:id', async (req, res) => { await alterarCarro(req.params.id, req.body); res.send(); });
api.delete('/carros/:id', async (req, res) => { await deletarCarro(req.params.id); res.send(); });


api.get('/clientes', async (req, res) => res.send(await listarClientes()));
api.get('/clientes/:id', async (req, res) => res.send(await consultarCliente(req.params.id)));
api.get('/clientes/filtrar', async (req, res) => res.send(await filtrarClientesPorNome(req.query.nome)));
api.post('/clientes', async (req, res) => res.send({ id: await inserirCliente(req.body) }));
api.put('/clientes/:id', async (req, res) => { await alterarCliente(req.params.id, req.body); res.send(); });
api.delete('/clientes/:id', async (req, res) => { await deletarCliente(req.params.id); res.send(); });


api.get('/produtos', async (req, res) => res.send(await listarProdutos()));
api.get('/produtos/:id', async (req, res) => res.send(await consultarProduto(req.params.id)));
api.get('/produtos/filtrar', async (req, res) => res.send(await filtrarProdutosPorNome(req.query.nome)));
api.post('/produtos', async (req, res) => res.send({ id: await inserirProduto(req.body) }));
api.put('/produtos/:id', async (req, res) => { await alterarProduto(req.params.id, req.body); res.send(); });
api.delete('/produtos/:id', async (req, res) => { await deletarProduto(req.params.id); res.send(); });


api.get('/vendas', async (req, res) => res.send(await listarVendas()));
api.get('/vendas/:id', async (req, res) => res.send(await consultarVenda(req.params.id)));
api.get('/vendas/filtrar', async (req, res) => res.send(await filtrarVendasPorData(req.query.data)));
api.post('/vendas', async (req, res) => res.send({ id: await inserirVenda(req.body) }));
api.put('/vendas/:id', async (req, res) => { await alterarVenda(req.params.id, req.body); res.send(); });
api.delete('/vendas/:id', async (req, res) => { await deletarVenda(req.params.id); res.send(); });

api.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});