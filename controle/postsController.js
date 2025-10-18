import {
  postModelCreate,
  postModelDeletar,
  postModelLista,
  postModelListaId,
  postModelUpdate,
  getPostsWithCategories,
} from '../models/postsModel.js';

export async function criarPostagem(req, res) {
  try {
    const { title, content, category } = req.body;
    const user = req.user.id;

    // imagem vem do multer
    const image = req.file ? req.file.filename : null;

    // categorias
    // Se o frontend mandou JSON.stringify([...]), aqui converte
    let categoriasArray = [];
    try {
      categoriasArray = JSON.parse(category);
    } catch {
      if (Array.isArray(category)) {
        categoriasArray = category;
      }
    }

    if (!title || !content) {
      return res.status(400).json({
        error: 'Campos de título e conteudo são obrigatórios para postar.',
      });
    }

    const postagem = {
      title,
      content,
      image, // pega o nome do arquivo
      user,
      category: categoriasArray,
      view: 0, // Sempre começa com 0 views
    };

    const resultado = await postModelCreate(postagem);

    return res.status(201).json({
      message: 'Postagem cadastrada com sucesso!',
      titulo: postagem.title,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar postagem:', error.message);
    return res.status(500).json({ error: error });
  }
}

export async function atualizarPostagem(req, res) {
  try {
    const { title, content, category } = req.body;
    const { id } = req.params;

    const getPost = await postModelListaId(id);
    if (!getPost)
      return res.status(404).json({ error: 'Postagem não encontrada' });

    const categorias = category
      ? Array.isArray(category)
        ? category
        : JSON.parse(category)
      : [];

    const image = req.file
      ? req.file.filename
      : req.body.image === ''
      ? null
      : getPost.image;

    const postAtualizado = {
      title,
      content,
      image,
      category: categorias,
    };

    await postModelUpdate(id, postAtualizado);
    res.status(200).json({ message: 'Postagem atualizada com sucesso.' });
    console.log(postAtualizado);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
}

export async function deletarPostagem(req, res) {
  try {
    const { id } = req.params;

    await postModelDeletar(id);
    res.status(200).json({ message: 'Postagem deletada com sucesso.' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
}

export async function listarPostagem(req, res) {
  try {
    const posts = await getPostsWithCategories();
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar posts' });
  }
}

export async function listarPostagemId(req, res) {
  try {
    const { id } = req.params;
    const resultado = await postModelListaId(id);
    res.status(200).json(resultado);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
}
