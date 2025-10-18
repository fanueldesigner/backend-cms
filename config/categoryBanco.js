import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { dirname } from 'path';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = path.join(__dirname, '../blog.db');

export default async function getBancoDeDadosCategory() {
  try {
    const bancoDeDados = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await bancoDeDados.exec(`
        CREATE TABLE IF NOT EXISTS categories ( id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE);`);

    return bancoDeDados;
  } catch (error) {
    console.error('Erro ao conectar o banco de dados de Categorias');
    return null;
  }
}
