import getDbPost from '../config/postBanco.js';
import getBancoDeDadosPostCategories from '../config/categoryPostsBanco.js';
const db = await getDbPost();
const dataAtual = new Date().toISOString();

export async function postModelCreate(postagem) {
  try {
    const resultado = await db.run(
      `INSERT INTO posts (title, content, image, created_at, updated_at, user_id, views) VALUES (?, ?, ?, ?, ?, ?, ? )`,
      [
        postagem.title,
        postagem.content,
        postagem.image,
        dataAtual,
        dataAtual,
        postagem.user,
        // postagem.category,
        postagem.view,
      ],
    );

    const db2 = await getBancoDeDadosPostCategories();
    const postID = resultado.lastID;

    if (Array.isArray(postagem.category)) {
      for (const catId of postagem.category) {
        await db2.run(
          `INSERT INTO post_categories (post_id, categories_id) VALUES (?, ?)`,
          [postID, catId],
        );
      }
    }

    return { id: resultado.lastID, ...postagem }; // <- devolve o ID gerado
  } catch (err) {
    console.error('Erro ao acessar o banco de dados:', err.message);
    throw err;
  }
}

export async function postModelUpdate(postId, postAtualizado) {
  try {
    const getPost = await db.get('SELECT * FROM posts WHERE id = ?', [postId]);

    if (!getPost) {
      throw new Error('Postagem não encontrada');
    }

    const updatedAt = new Date().toISOString();

    // Título e conteúdo: mantém o valor antigo se não houver atualização
    const title = postAtualizado.title || getPost.title;
    const content = postAtualizado.content || getPost.content;

    // Imagem: só atualiza se houver nova imagem, senão mantém a antiga
    const imageToUpdate =
      postAtualizado.image !== undefined ? postAtualizado.image : getPost.image;

    // Atualiza a tabela posts
    await db.run(
      `UPDATE posts SET title = ?, content = ?, image = ?, updated_at = ? WHERE id = ?`,
      [title, content, imageToUpdate, updatedAt, postId],
    );

    if (Array.isArray(postAtualizado.category)) {
      await db.run('DELETE FROM post_categories WHERE post_id = ?', [postId]);

      for (const catId of postAtualizado.category) {
        await db.run(
          'INSERT INTO post_categories (post_id, categories_id) VALUES (?, ?)',
          [postId, catId],
        );
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Erro no postModelUpdate:', error.message);
    throw error;
  }
}

export async function postModelDeletar(postId) {
  try {
    const getPost = await db.get('SELECT * FROM posts WHERE id = ?', [postId]);

    if (!getPost) {
      throw new Error('Postagem não encontrado');
    }

    return await db.run('DELETE FROM posts WHERE id = ?', [postId]);
  } catch (error) {
    console.error('Erro ao deletar postagem:', error.message);
    throw error;
  }
}

export async function postModelLista() {
  try {
    const resultado = await db.all('SELECT * FROM posts');
    return resultado;
  } catch (error) {
    console.error('Erro ao buscar postagem:', error.message);
    throw error;
  }
}

export async function postModelListaId(postId) {
  try {
    const resultado = await db.get(
      `
    SELECT p.*, 
       GROUP_CONCAT(c.id || ':' || c.name) as categories
FROM posts p
LEFT JOIN post_categories pc ON p.id = pc.post_id
LEFT JOIN categories c ON pc.categories_id = c.id
WHERE p.id = ?
GROUP BY p.id;
    `,
      [postId],
    );

    if (!resultado) {
      throw new Error('Postagem não encontrada');
    }

    // transforma categories em array
    return {
      ...resultado,
      categories: resultado.categories
        ? resultado.categories.split(',').map((cat) => {
            const [id, name] = cat.split(':');
            return { id: Number(id), name };
          })
        : [],
    };
  } catch (error) {
    console.error('Erro ao buscar postagem:', error.message);
    throw error;
  }
}

export async function getPostsWithCategories() {
  try {
    const rows = await db.all(`
      SELECT 
        p.id,
        p.title,
        p.content,
        p.image,
        p.created_at,
        p.updated_at,
        p.user_id,
        p.views,
        GROUP_CONCAT(c.name) AS categories
      FROM posts p
      LEFT JOIN post_categories pc ON p.id = pc.post_id
      LEFT JOIN categories c ON c.id = pc.categories_id
      GROUP BY p.id
    `);

    // transformar categories em array
    return rows.map((row) => ({
      ...row,
      category: row.categories ? row.categories.split(',') : [],
    }));
  } catch (err) {
    console.error('Erro ao buscar posts com categorias:', err.message);
    return [];
  }
}
