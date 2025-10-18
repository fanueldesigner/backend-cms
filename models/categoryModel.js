import getBancoDeDadosCategory from '../config/categoryBanco.js';

export async function categoryModelCreate(categoria) {
  try {
    const db = await getBancoDeDadosCategory();

    const resultado = await db.run(`INSERT INTO categories (name) VALUES (?)`, [
      categoria.name,
    ]);

    console.log(resultado);
    return resultado;
  } catch (error) {
    console.error('Erro ao cadastrar categoria:', error.message);
  }
}

export async function categoryModelUpdate(userId, updateCategory) {
  try {
    const db = await getBancoDeDadosCategory();
    const getCategoria = await db.get(`SELECT * FROM categories WHERE id = ?`, [
      userId,
    ]);

    if (!getCategoria) {
      throw new Error('Categoria não encontrado');
    }

    const { name = getCategoria.name } = updateCategory;

    await db.run(`UPDATE categories SET name = ? WHERE id = ?`, [name, userId]);

    return { success: true };
  } catch (error) {
    console.error('Erro no updateCategory:', err.message);
    throw error;
  }
}

export async function categoryModelDelete(userId) {
  try {
    const db = await getBancoDeDadosCategory();
    const resultado = await db.run(`DELETE FROM categories WHERE id = ?`, [
      userId,
    ]);
    return resultado;
  } catch (error) {
    console.error('Erro ao deletar categoria:', error.message);
    throw error;
  }
}

export async function categoryModelList() {
  try {
    const db = await getBancoDeDadosCategory();

    const resultado = await db.all(`SELECT * FROM categories`);

    return resultado;
  } catch (error) {
    console.error('Erro ao buscar categorias:', error.message);
    throw error;
  }
}

export async function categoriaModelListId(id) {
  try {
    const db = await getBancoDeDadosCategory();

    const resultado = await db.get(`SELECT * FROM categories WHERE id = ?`, [
      id,
    ]);

    if (!resultado) {
      throw new Error('Categoria não encontrada');
    }

    return resultado;
  } catch (error) {
    console.error('Erro ao buscar categoria:', error.message);
    throw error;
  }
}

// models/categoryModel.js
export async function findCategoryByName(name) {
  try {
    const db = await getBancoDeDadosCategory();
    const categoria = await db.get('SELECT * FROM categories WHERE name = ?', [
      name,
    ]);
    return categoria; // null se não existir
  } catch (err) {
    console.error('Erro ao buscar categoria:', err.message);
    return null;
  }
}
