import {
  addLike,
  countLikesByPost,
  findLikeByUser,
  listUsersWhoLiked,
  removeLike,
} from '../models/likeModel.js';

export async function toggleLike(req, res) {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const like = await findLikeByUser(userId, postId);
    if (like) {
      await removeLike(like.id);
      return res
        .status(400)
        .json({ liked: false, message: 'Like removido com sucesso' });
    } else {
      await addLike(userId, postId);
      return res
        .status(201)
        .json({ liked: true, message: 'Like adicionado com sucesso' });
    }
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: 'Erro ao adicionar like', details: error.message });
  }
}

export const countLikes = async (req, res) => {
  try {
    const { postId } = req.params;
    const row = await countLikesByPost(postId);
    return res.json({ postId, totalLikes: row ? row.totalLikes : 0 });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: 'Erro ao contar likes', details: err.message });
  }
};

export const totalLike = async (req, res) => {
  try {
    const { postId } = req.params;
    const users = await listUsersWhoLiked(postId);
    return res.json({ postId, likedBy: users || [] });
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Erro ao listar likes', details: error.message });
  }
};
