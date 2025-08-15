import { connection } from './connection.js';

export async function listarFilmes() {
  const [registros] = await connection.query('SELECT * FROM filmes');
  return registros;
}

export async function consultarFilme(id) {
  const [registros] = await connection.query('SELECT * FROM filmes WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarFilmesPorNome(titulo) {
  const [registros] = await connection.query(
    'SELECT * FROM filmes WHERE titulo LIKE ?', [`%${titulo}%`]
  );
  return registros;
}

export async function inserirFilme(filme) {
  const comando = `
    INSERT INTO filmes (titulo, genero, ano, diretor)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    filme.titulo, filme.ano, filme.genero,
    filme.diretor
  ]);
  return info.insertId;
}

export async function alterarFilme(id, filme) {
  const comando = `
    UPDATE filmes
       SET titulo = ?, genero = ?, ano = ?, diretor = ?
  `;
  await connection.query(comando, [
    filme.titulo, filme.genero, filme.ano,
 filme.diretor,id
  ]);
}

export async function deletarFilme(id) {
  await connection.query('DELETE FROM filmes WHERE id = ?', [id]);
}
