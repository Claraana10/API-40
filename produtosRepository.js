import { connection } from './connection.js';

export async function listarProdutos() {
  const [registros] = await connection.query('SELECT * FROM produtos');
  return registros;
}

export async function consultarProduto(id) {
  const [registros] = await connection.query('SELECT * FROM produtos WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarProdutosPorNome(nome) {
  const [registros] = await connection.query(
    'SELECT * FROM produtos WHERE nome LIKE ?', [`%${nome}%`]
  );
  return registros;
}

export async function inserirProduto(produto) {
  const comando = `
    INSERT INTO produtos (nome, preco, estoque)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    produto.nome, produto.preco, produto.estoque
  ]);
  return info.insertId;
}

export async function alterarProduto(id, produto) {
  const comando = `
    UPDATE produtos
       SET nome = ?, 
           preco = ?,
           estoque = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    produto.nome, produto.preco, produto.estoque, id
  ]);
}

export async function deletarProduto(id) {
  await connection.query('DELETE FROM produtos WHERE id = ?', [id]);
}
