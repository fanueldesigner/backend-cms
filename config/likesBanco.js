import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { dirname } from 'path';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = path.join(__dirname, '../blog.db');

export default async function () {
  try {
    const db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await db.exec(
      'CREATE TABLE IF NOT EXISTS likes ( id INTEGER PRIMARY KEY AUTOINCREMENT, userId INTEGER NOT NULL, postId INTEGER NOT NULL, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (postId) REFERENCES posts(id) ON DELETE CASCADE, UNIQUE(userId, postId));',
    );

    console.log('✅ Banco de dados SQLite conectado com sucesso.');
    return db;
  } catch (error) {
    console.error('Erro ao conectar o banco de dados de likes', error.message);
    return null;
  }
}
