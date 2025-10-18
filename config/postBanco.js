import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { dirname } from 'path';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = path.join(__dirname, '../blog.db');

export default async function getDbPost() {
  try {
    const db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    title TEXT NOT NULL, 
    content TEXT NOT NULL, 
    image TEXT, 
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP, 
    user_id INTEGER NOT NULL, 
    views INTEGER DEFAULT 0, 
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);
    console.log('✅ Banco de dados SQLite conectado com sucesso.');

    return db;
  } catch (error) {
    console.error(
      'Erro ao conectar o banco de dados de Postagens',
      error.message,
    );
    return null;
  }
}
