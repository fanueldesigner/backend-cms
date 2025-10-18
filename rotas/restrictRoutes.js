import express from 'express';
import { autenticarToken } from '../middleware/authMiddle.js';
import { getPerfilController } from '../controle/perfilController.js';
import {
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
  listarCategoria,
  listarCategoriaId,
} from '../controle/categoryController.js';
import {
  atualizarPostagem,
  criarPostagem,
  deletarPostagem,
  listarPostagem,
  listarPostagemId,
} from '../controle/postsController.js';
import {
  atualizarComentario,
  criarComentario,
  deletarComentario,
  listarComentario,
  listarComentarioPost,
} from '../controle/comentarioController.js';
import {
  countLikes,
  toggleLike,
  totalLike,
} from '../controle/likeController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/perfil', autenticarToken, getPerfilController);

// categorias
router.post('/categoria/criar', autenticarToken, criarCategoria);
router.put('/categoria/atualizar/:id', autenticarToken, atualizarCategoria);
router.delete('/categoria/deletar/:id', autenticarToken, deletarCategoria);
router.get('/categoria', listarCategoria);
router.get('/categoria/:id', autenticarToken, listarCategoriaId);

// postagens
router.post(
  '/postagem/criar',
  autenticarToken,
  upload.single('image'),
  criarPostagem,
);
router.put(
  '/postagem/atualizar/:id',
  autenticarToken,
  upload.single('image'),
  atualizarPostagem,
);
router.delete('/postagem/deletar/:id', autenticarToken, deletarPostagem);
router.get('/postagem/', autenticarToken, listarPostagem);
router.get('/postagem/:id', autenticarToken, listarPostagemId);

// comentários
router.post('/comentario/criar/:postId', autenticarToken, criarComentario);
router.delete(
  '/comentario/deletar/:commentId',
  autenticarToken,
  deletarComentario,
);
router.put(
  '/comentario/atualizar/:commentId',
  autenticarToken,
  atualizarComentario,
);
router.get('/comentario', listarComentario);
router.get('/comentario/:postId', autenticarToken, listarComentarioPost);

// likes
router.post('/postagem/:postId/like', autenticarToken, toggleLike);
router.get('/postagem/:postId/like/count', countLikes);
router.get('/postagem/:postId/likes', totalLike);

export default router;
