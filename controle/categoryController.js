import { error } from 'console';
import {
  categoryModelCreate,
  categoryModelUpdate,
  categoryModelDelete,
  categoryModelList,
  categoriaModelListId,
  findCategoryByName,
} from '../models/categoryModel.js';

export async function criarCategoria(req, res) {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Campo name é obrigatório!' });
    }
    const existente = await findCategoryByName(name);

    if (existente) {
      return res
        .status(400)
        .json({ error: 'Já existe uma categoria com este nome' });
    }

    const resultado = await categoryModelCreate({ name });
    return res.status(201).json({
      message: 'Categoria criada com sucesso!',
      id: resultado.lastID,
      name: name,
    });
  } catch (error) {
    console.error('Erro inesperado ao criar categoria:', error.message);
    return res.status(500).json({ error: 'Erro inesperado no servidor. ain' });
  }
}

export async function atualizarCategoria(req, res) {
  const { id } = req.params;
  const updateCategory = req.body;

  try {
    await categoryModelUpdate(id, updateCategory);
    res.status(200).json({ message: 'Categoria atualizada com sucesso.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deletarCategoria(req, res) {
  const { id } = req.params;
  try {
    await categoryModelDelete(id);
    res.status(200).json({ message: 'Categoria deletada com sucesso.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function listarCategoria(req, res) {
  try {
    const categorias = await categoryModelList();
    res.status(200).json(categorias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function listarCategoriaId(req, res) {
  const { id } = req.params;
  try {
    const categoria = await categoriaModelListId(id);
    res.status(200).json(categoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
