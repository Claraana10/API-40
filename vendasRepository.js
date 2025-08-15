import { connection } from './connection.js';

export async function listarVendas() {
  const [registros] = await connection.query('SELECT * FROM vendas');
  return registros;
}

export async function consultarVenda(id) {
  const [registros] = await connection.query('SELECT * FROM vendas WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarVendasPorData(nomeCliente) {
  const [registros] = await connection.query(
    `SELECT v.* FROM vendas v
     INNER JOIN clientes c ON v.id_cliente = c.id
     WHERE c.nome LIKE ?`,
    [`%${nomeCliente}%`]
  );
  return registros;
}

export async function inserirVenda(venda) {
  const comando = `
    INSERT INTO vendas (id_cliente, id_produto, quantidade, data_venda)
    VALUES (?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    venda.id_cliente, venda.id_produto, venda.quantidade, venda.data_venda
  ]);
  return info.insertId;
}

export async function alterarVenda(id, venda) {
  const comando = `
    UPDATE vendas
       SET id_cliente = ?, 
       id_produto = ?,
        quantidade = ?, 
        data_venda = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    venda.id_cliente, venda.id_produto, venda.quantidade, venda.data_venda, id
  ]);
}

export async function deletarVenda(id) {
  await connection.query('DELETE FROM vendas WHERE id = ?', [id]);
}
