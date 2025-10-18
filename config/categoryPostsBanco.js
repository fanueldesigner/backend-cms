import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { dirname } from 'path';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = path.join(__dirname, '../blog.db');

export default async function getBancoDeDadosPostCategories() {
  try {
    const bancoDeDados = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await bancoDeDados.exec(`
      CREATE TABLE IF NOT EXISTS post_categories (
        post_id INTEGER NOT NULL,
        categories_id INTEGER NOT NULL,
        FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
        FOREIGN KEY (categories_id) REFERENCES categories(id) ON DELETE CASCADE,
        PRIMARY KEY (post_id, categories_id)
);`);
    console.log('✅ Tabela post_categories criada/verificada.');
    return bancoDeDados;
  } catch (error) {
    console.error(
      'Erro ao conectar o banco de dados de PostCategories:',
      error,
    );
    return null;
  }
}
