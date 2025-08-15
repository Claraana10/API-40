import { connection } from './connection.js';

export async function listarTrabalhos() {
  const [registros] = await connection.query('SELECT * FROM trabalhos_motos');
  return registros;
}

export async function consultarTrabalho(id) {
  const [registros] = await connection.query(
    'SELECT * FROM trabalhos_motos WHERE id = ?', [id]
  );
  return registros[0];
}

export async function filtrarTrabalhosPorNome(servico) {
  const [registros] = await connection.query(
    'SELECT * FROM trabalhos_motos WHERE servico LIKE ?', [`%${servico}%`]
  );
  return registros;
}

export async function inserirTrabalho(trabalho) {
  const comando = `
    INSERT INTO trabalhos_motos (cliente, modelo_moto, servico, data, preco)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    trabalho.cliente, trabalho.modelo_moto, trabalho.servico, trabalho.data, trabalho.preco

  ]);
  return info.insertId;
}

export async function alterarTrabalho(id, trabalho) {
  const comando = `
    UPDATE trabalhos_motos
       SET cliente = ?, 
           modelo_moto = ?, 
            servico = ?,
            data = ?,
            preco = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    trabalho.cliente, trabalho.modelo_moto, trabalho.servico, trabalho.data, trabalho.preco, id
  ]);
}

export async function deletarTrabalho(id) {
  await connection.query('DELETE FROM trabalhos_motos WHERE id = ?', [id]);
}
