import { connection } from './connection.js';

export async function listarTimes() {
  const [registros] = await connection.query('SELECT * FROM times_futebol');
  return registros;
}

export async function consultarTime(id) {
  const [registros] = await connection.query('SELECT * FROM times_futebol WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarTimesPorNome(nome) {
  const [registros] = await connection.query(
    'SELECT * FROM times_futebol WHERE nome LIKE ?', [`%${nome}%`]
  );
  return registros;
}

export async function inserirTime(time) {
  const comando = `
    INSERT INTO times_futebol (nome, cidade, estado, pais, ano_fundacao)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    time.nome, time.cidade, time.estado, time.pais, time.ano_fundacao
  ]);
  return info.insertId;
}

export async function alterarTime(id, time) {
  const comando = `
    UPDATE times_futebol
       SET nome = ?, 
       cidade = ?, 
       estado = ?, 
       pais = ?, 
       ano_fundacao = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    time.nome, time.cidade, time.estado, time.pais, time.ano_fundacao, id
  ]);
}

export async function deletarTime(id) {
  await connection.query('DELETE FROM times_futebol WHERE id = ?', [id]);
}
