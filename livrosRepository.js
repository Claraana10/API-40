import { connection } from './connection.js';

export async function listarLivros() {
  const [registros] = await connection.query('SELECT * FROM livros');
  return registros;
}

export async function consultarLivro(id) {
  const [registros] = await connection.query('SELECT * FROM livros WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarLivrosPorNome(titulo) {
  const [registros] = await connection.query(
    'SELECT * FROM livros WHERE titulo LIKE ?', [`%${titulo}%`]
  );
  return registros;
}

export async function inserirLivro(livro) {
  const comando = `
    INSERT INTO livros (titulo, autor, ano, genero, paginas)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    livro.titulo, livro.autor, livro.ano, livro.genero, livro.paginas
  ]);
  return info.insertId;
}

export async function alterarLivro(id, livro) {
  const comando = `
    UPDATE livros
       SET titulo = ?, autor = ?, ano = ?, genero = ?, paginas = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    livro.titulo, livro.autor, livro.ano, livro.genero, livro.paginas, id
  ]);
}

export async function deletarLivro(id) {
  await connection.query('DELETE FROM livros WHERE id = ?', [id]);
}
