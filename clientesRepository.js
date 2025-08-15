import { connection } from './connection.js';

export async function listarClientes() {
  const [registros] = await connection.query('SELECT * FROM clientes');
  return registros;
}

export async function consultarCliente(id) {
  const [registros] = await connection.query(
    'SELECT * FROM clientes WHERE id = ?',
    [id]
  );
  return registros[0];
}

export async function filtrarClientesPorNome(nome) {
  const [registros] = await connection.query(
    'SELECT * FROM clientes WHERE nome LIKE ?',
    [`%${nome}%`]
  );
  return registros;
}

export async function inserirCliente(cliente) {
  const comando = `
    INSERT INTO clientes (nome, email, telefone)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    cliente.nome,
    cliente.email,
    cliente.telefone
  ]);
  return info.insertId;
}

export async function alterarCliente(id, cliente) {
  const comando = `
    UPDATE clientes
       SET nome = ?,
           email = ?,
           telefone = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    cliente.nome,
    cliente.email,
    cliente.telefone,
    id
  ]);
}

export async function deletarCliente(id) {
  await connection.query('DELETE FROM clientes WHERE id = ?', [id]);
}
