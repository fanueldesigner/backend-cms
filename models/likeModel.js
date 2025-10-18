import getDb from '../config/likesBanco.js';
const db = await getDb();

// Verifica se já existe like do usuário no post
export async function findLikeByUser(userId, postId, callback) {
  try {
    const resultado = await db.get(
      'SELECT * FROM likes WHERE userId = ? AND postId = ?',
      [userId, postId],
      callback,
    );

    return resultado;
  } catch (error) {
    console.error('Erro na função de like:', error.message);
    throw error;
  }
}

// Adiciona um like
export function addLike(userId, postId, callback) {
  try {
    const resultado = db.run(
      'INSERT INTO likes (userId, postId) VALUES (?, ?)',
      [userId, postId],
      callback,
    );
    return resultado;
  } catch (error) {
    console.error('Erro ao adicionar o like:', error.message);
    throw error;
  }
}

// Remove um like pelo ID
export function removeLike(likeId, callback) {
  try {
    const resultado = db.run(
      'DELETE FROM likes WHERE id = ?',
      [likeId],
      callback,
    );
    return resultado;
  } catch (error) {
    console.error('Erro ao retirar o like:', error.message);
    throw error;
  }
}

// Conta total de likes de um post
export const countLikesByPost = async (postId, callback) => {
  try {
    return await db.get(
      'SELECT COUNT(*) as totalLikes FROM likes WHERE postId = ?',
      [postId],
      callback,
    );
  } catch (error) {
    console.error('Erro ao retirar o like:', error.message);
    throw error;
  }
};

// Lista todos os usuários que curtiram um post
export const listUsersWhoLiked = async (postId, callback) => {
  try {
    return await db.all(
      `SELECT u.id, u.name 
         FROM likes l
         JOIN users u ON l.userId = u.id
         WHERE l.postId = ?`,
      [postId],
      callback,
    );
  } catch (error) {
    console.error('Erro ao buscar o like:', error.message);
    throw error;
  }
};
