import express from 'express';
import {
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
  listarUsuario,
  listarUsuarioId,
} from '../controle/userController.js';
import { loginController } from '../controle/loginController.js';

const router = express.Router();

router.post('/cadastro', criarUsuario);
router.put('/atualizar/:id', atualizarUsuario);
router.delete('/deletar/:id', deletarUsuario);
router.get('/', listarUsuario);
router.get('/abacate', listarUsuario);
router.get('/:id', listarUsuarioId);
router.post('/login', loginController);

//image upload

export default router;
