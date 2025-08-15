import { connection } from "./connection.js";

export async function listarCursos() {
  const [registros] = await connection.query('SELECT * FROM curso');
  return registros;
}

export async function consultarCurso(id) {
  const [registros] = await connection.query('SELECT * FROM curso WHERE id = ?', [id]);
  return registros[0];
}

export async function filtrarCursosPorNome(nome) {
  const [registros] = await connection.query(
    'SELECT * FROM curso WHERE nome LIKE ?', [`%${nome}%`]
  );
  return registros;
}

export async function inserirCurso(novoCurso) {
  const comando = `
    INSERT INTO curso (nome, carga_horaria, area)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    novoCurso.nome, novoCurso.carga_horaria, novoCurso.area
  ]);
  return info.insertId;
}

export async function alterarCurso(id, curso) {
  const comando = `
    UPDATE curso
       SET nome = ?,
        carga_horaria = ?,
         area = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    curso.nome, curso.carga_horaria, curso.area, id
  ]);
}

export async function deletarCurso(id) {
  await connection.query('DELETE FROM curso WHERE id = ?', [id]);
}
