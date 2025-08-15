import { connection } from './connection.js';

export async function listarSeries() {
  const [registros] = await connection.query('SELECT * FROM series');
  return registros;
}

export async function consultarSerie(id) {
  const [registros] = await connection.query('SELECT * FROM series WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarSeriesPorNome(titulo) {
  const [registros] = await connection.query(
    'SELECT * FROM series WHERE titulo LIKE ?', [`%${titulo}%`]
  );
  return registros;
}

export async function inserirSerie(serie) {
  const comando = `
    INSERT INTO series (titulo, genero, temporadas, plataforma)
    VALUES (?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    serie.titulo, serie.genero, serie.temporadas, serie.plataforma
  ]);
  return info.insertId;
}

export async function alterarSerie(id, serie) {
  const comando = `
    UPDATE series
       SET titulo = ?, 
      genero = ?, 
       temporadas = ?,
        plataforma = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    serie.titulo, serie.genero, serie.temporadas, serie.plataforma, id
  ]);
}

export async function deletarSerie(id) {
  await connection.query('DELETE FROM series WHERE id = ?', [id]);
}
