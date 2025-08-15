import { connection } from './connection.js';

export async function listarPizza() {
  const [registros] = await connection.query('SELECT * FROM pizza');
  return registros;
}

export async function consultarPizza(id) {
  const [registros] = await connection.query('SELECT * FROM pizza WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarPizzasPorNome(sabor) {
  const [registros] = await connection.query(
    'SELECT * FROM pizza WHERE sabor LIKE ?', [`%${sabor}%`]
  );
  return registros;
}

export async function inserirPizza(pizza) {
  const comando = `
    INSERT INTO pizza (sabor, tamanho, preco)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    pizza.sabor, pizza.tamanho, pizza.preco
  ]);
  return info.insertId;
}

export async function alterarPizza(id, pizza) {
  const comando = `
    UPDATE pizza
       SET sabor = ?, 
           tamanho = ?,
           preco = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    pizza.sabor, pizza.tamanho, pizza.preco, id
  ]);
}

export async function deletarPizza(id) {
  await connection.query('DELETE FROM pizza WHERE id = ?', [id]);
}
