import { connection } from './connection.js';

export async function inserirCarro(carro) {
  const comando = `
    INSERT INTO Carros1 (modelo, marca, ano, preco)
    VALUES (?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    carro.modelo,
    carro.marca,
    carro.ano,
    carro.preco
  ]);
  return info.insertId;
}

export async function alterarCarro(id, carro) {
  const comando = `
    UPDATE Carros1
       SET modelo = ?,
           marca = ?,
           ano = ?,
           preco = ?
     WHERE id = ?
  `;
  await connection.query(comando, [
    carro.modelo,
    carro.marca,
    carro.ano,
    carro.preco,
    id
  ]);
}
