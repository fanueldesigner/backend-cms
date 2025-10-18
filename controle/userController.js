import {
  userModelCreate,
  userModelUpdate,
  userModelDelete,
  userModelList,
  userModelListUser,
} from '../models/userModel.js';

export async function criarUsuario(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: 'Todos os campos são obrigatórios.' });
    }

    const resultado = await userModelCreate(
      { name, email, password },
      (err) => {
        if (err) {
          console.error('Erro ao inserir no banco:', err.message);
          return res.status(500).json({ error: 'Erro ao criar usuário!' });
        }
      },
    );

    return res.status(201).json({
      message: 'Usuário criado com sucesso!',
      id: resultado.lastID,
      usario: resultado.name,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar usuário:', error.message);
    return res.status(500).json({ error: 'Erro inesperado no servidor.' });
  }
}

export async function atualizarUsuario(req, res) {
  const { id } = req.params;
  const updatedFields = req.body;

  try {
    await userModelUpdate(id, updatedFields);
    res.status(200).json({ message: 'Usuário atualizado com sucesso.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deletarUsuario(req, res) {
  const { id } = req.params;

  try {
    const resultado = await userModelDelete(id);

    if (resultado.changes === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    res.status(200).json({ message: 'Usuário deletado com sucesso.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function listarUsuario(req, res) {
  try {
    const users = await userModelList();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar usuários.' });
  }
}

export async function listarUsuarioId(req, res) {
  const { id } = req.params;
  try {
    const resultado = await userModelListUser(id);

    if (!resultado) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    res.status(200).json({
      message: 'Usuário encontrado com sucesso.',
      id: resultado.id,
      name: resultado.name,
      email: resultado.email,
      created_at: resultado.created_at,
      updated_at: resultado.updated_at,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
