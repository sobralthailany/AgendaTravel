
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('reservas.db');

export function initDatabase() {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS reservas (
        id INTEGER PRIMARY KEY NOT NULL,
        destino TEXT NOT NULL,
        data_inicio TEXT,
        data_fim TEXT,
        passageiros INTEGER,
        observacoes TEXT
      );`
    );
  });
}

export function getReservas(callback) {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM reservas ORDER BY id DESC;', [], (_, { rows }) => {
      callback(rows._array);
    });
  });
}

export function addReserva(reserva, success) {
  const { destino, data_inicio, data_fim, passageiros, observacoes } = reserva;
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO reservas (destino, data_inicio, data_fim, passageiros, observacoes) values (?, ?, ?, ?, ?);',
      [destino, data_inicio, data_fim, passageiros, observacoes],
      (_, result) => success(result)
    );
  });
}

export function getReservaById(id, callback) {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM reservas WHERE id = ?;', [id], (_, { rows }) => callback(rows._array[0]));
  });
}

export function deleteReserva(id, success) {
  db.transaction(tx => {
    tx.executeSql('DELETE FROM reservas WHERE id = ?;', [id], () => success());
  });
}

export function updateReserva(reserva, success) {
  const { id, destino, data_inicio, data_fim, passageiros, observacoes } = reserva;
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE reservas SET destino = ?, data_inicio = ?, data_fim = ?, passageiros = ?, observacoes = ? WHERE id = ?;',
      [destino, data_inicio, data_fim, passageiros, observacoes, id],
      () => success()
    );
  });
}
