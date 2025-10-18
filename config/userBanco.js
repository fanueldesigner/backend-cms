import sqlite3 from 'sqlite3';
import path from 'path';
import { open } from 'sqlite';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Esses dois abaixo servem para usar __dirname com ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = path.join(__dirname, '../blog.db');

export default async function getBancoDeDadosUser() {
  try {
    const bancoDeDados = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await bancoDeDados.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      ); 
    `);

    console.log('✅ Banco de dados SQLite conectado com sucesso.');
    return bancoDeDados;
  } catch (error) {
    console.error('❌ Erro ao conectar ao banco de dados:', error.message);
    return null;
  }
}
