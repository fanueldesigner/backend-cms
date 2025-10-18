import {
  atualizarComentarioModel,
  criarComentarioModel,
  deletarComentarioModel,
  findPostById,
  listarComentarioModel,
  listarComentarioModelId,
  comentarioID,
} from '../models/comentModel.js';

export async function criarComentario(req, res) {
  try {
    const { content, parentId = null } = req.body;
    const postId = parseInt(req.params.postId);
    const userId = req.user.id;

    if (!content || content.trim() === '') {
      return res
        .status(400)
        .json({ error: 'É obrigatório escrever algo para comentar!' });
    }

    const post = await findPostById(postId);
    if (!post) {
      return res.status(404).json({ error: 'Postagem não encontrada.' });
    }

    const resultado = await criarComentarioModel({
      content,
      postId,
      userId,
      parentId,
    });

    return res.status(201).json({
      message: 'Comentário criado com sucesso!',
      resultado,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar comentário:', error.message, error);
    return res.status(500).json({ error: 'Erro inesperado no servidor.' });
  }
}

function organizarComentarios(comentarios) {
  const mapa = {};
  const raiz = [];

  comentarios.forEach((c) => {
    c.replies = [];
    mapa[c.id] = c;
  });

  comentarios.forEach((c) => {
    if (c.parent_id) {
      mapa[c.parent_id]?.replies.push(c);
    } else {
      raiz.push(c);
    }
  });

  return raiz;
}

export async function deletarComentario(req, res) {
  try {
    const { commentId } = req.params;
    const comentario = await comentarioID(commentId);

    await deletarComentarioModel(commentId);
    return res.status(201).json({
      message: 'Comentário deletado com sucesso!',
      conteudo: comentario.content,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar comentário:', error.message, error);
    return res.status(500).json({ error: error.message });
  }
}

export async function atualizarComentario(req, res) {
  try {
    const { commentId } = req.params;
    const { comentario } = req.body;

    if (!comentario) {
      return res.status(404).json({ error: 'Comentário não pode ser vazio.' });
    }

    await atualizarComentarioModel(commentId, comentario);
    return res.status(201).json({
      message: 'Comentário atualizado com sucesso!',
      comentario,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar comentário:', error.message, error);
    return res.status(500).json({ error: 'Erro inesperado no servidor.' });
  }
}

export async function listarComentario(req, res) {
  try {
    const lista = await listarComentarioModel();
    const arvore = organizarComentarios(lista);
    return res.status(201).json({ total: lista.length, comentarios: arvore });
  } catch (error) {
    console.error(
      'Erro inesperado ao exibir os comentários:',
      error.message,
      error,
    );
    return res.status(500).json({ error: 'Erro inesperado no servidor.' });
  }
}

export async function listarComentarioPost(req, res) {
  try {
    const { postId } = req.params;
    const resultado = await listarComentarioModelId(postId);
    const arvore = organizarComentarios(resultado);

    res.status(200).json({
      postId,
      total: resultado.length,
      comentarios: arvore,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro inesperado no servidor.' });
  }
}
