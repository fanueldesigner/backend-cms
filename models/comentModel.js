import dbComentario from '../config/comentBanco.js';
const db = await dbComentario();

export async function criarComentarioModel(comentario) {
  try {
    const { content, postId, userId, parentId = null } = comentario;
    const dataAtual = new Date().toISOString();

    const resultado = await db.run(
      'INSERT INTO comments (content, created_at, post_id, user_id, parent_id) VALUES (?, ?, ?, ?, ?)',
      [content, dataAtual, postId, userId, parentId],
    );

    const comentarioCriado = await db.get(
      `
      SELECT c.id, c.content, c.created_at, c.parent_id,
             p.title AS post_title,
             u.name AS user_name
      FROM comments c
      JOIN posts p ON c.post_id = p.id
      JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
      `,
      [resultado.lastID],
    );

    return comentarioCriado;
  } catch (err) {
    console.error('Erro ao acessar o banco de dados:', err.message);
    throw err;
  }
}

export async function deletarComentarioModel(commentId) {
  try {
    const selecionarComentario = await db.get(
      `SELECT * FROM comments WHERE id = ?`,
      [commentId],
    );

    if (!selecionarComentario) {
      throw new Error('Comentário não encontrado');
    }

    return await db.run(`DELETE FROM comments WHERE id = ?`, [commentId]);
  } catch (error) {
    console.error('Erro ao deletar comentário:', error.message);
    throw error;
  }
}

export async function atualizarComentarioModel(commentId, comentario) {
  try {
    const getComentario = await db.get(`SELECT * FROM comments WHERE id = ?`, [
      commentId,
    ]);

    console.log(getComentario);
    console.log('ID do comentário recebido:', commentId);
    if (!getComentario) {
      throw new Error('Comentário não encontrado');
    }

    const { conteudo = getComentario.content } = comentario;
    console.log(comentario, conteudo);

    await db.run('UPDATE comments SET content = ? WHERE id = ?', [
      comentario,
      commentId,
    ]);

    return { success: true };
  } catch (err) {
    console.error('Erro ao acessar o banco de dados:', err.message);
    throw err;
  }
}

export async function listarComentarioModel() {
  try {
    return db.all(` 
      SELECT 
        c.id, 
        c.content, 
        c.created_at, 
        c.parent_id,
        c.post_id,
        u.name AS user_name,
        p.title AS post_title
      FROM comments c
      JOIN users u ON c.user_id = u.id
      JOIN posts p ON c.post_id = p.id
      ORDER BY c.created_at ASC
  `);
  } catch (error) {
    console.error('Erro ao acessar o banco de dados:', error.message);
  }
}

export async function listarComentarioModelId(postId) {
  try {
    return db.all(
      `
      SELECT c.id, c.content, c.created_at, c.parent_id,
            u.name AS user_name
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ?
      ORDER BY c.created_at ASC
    `,
      [postId],
    );
  } catch (error) {
    console.error('Erro ao acessar o banco de dados:', error.message);
  }
}

export async function comentarioID(id) {
  return await db.get(`SELECT * FROM comments WHERE id = ?`, [id]);
}

export async function findPostById(postId) {
  const post = await db.get('SELECT * FROM posts WHERE id = ?', [postId]);
  return post;
}
