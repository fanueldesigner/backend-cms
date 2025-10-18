import getBancoDeDadosUser from '../config/userBanco.js';
import bcrypt from 'bcryptjs';

export async function userModelCreate(user, callback) {
  try {
    const bancoDeDadosUser = await getBancoDeDadosUser();
    const criptpassword = await bcrypt.hash(user.password, 10);
    const dataAtual = new Date().toISOString();
    const sql = `INSERT INTO users (name, email, password, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`;

    const result = await bancoDeDadosUser.run(
      sql,
      [user.name, user.email, criptpassword, dataAtual, dataAtual],
      function (err) {
        if (err) {
          return callback(err);
        }

        return callback(null, { id: this.lastID, name: this.name });
      },
    );

    return result;
  } catch (err) {
    console.error('Erro ao acessar o banco de dados:', err.message);
  }
}

export async function userModelUpdate(userId, updatedFields) {
  const bancoDeDadosUser = await getBancoDeDadosUser();
  try {
    const usuario = await bancoDeDadosUser.get(
      'SELECT * FROM users WHERE id = ?',
      [userId],
    );

    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }

    const {
      name = usuario.name,
      email = usuario.email,
      password = null,
    } = updatedFields;

    let hashedPassword = usuario.password;
    if (password) {
      const salt = bcrypt.genSaltSync(10);
      hashedPassword = bcrypt.hashSync(password, salt);
    }

    const updatedAt = new Date().toISOString();

    await bancoDeDadosUser.run(
      `UPDATE users SET name = ?, email = ?, password = ?, updated_at = ? WHERE id = ?`,
      [name, email, hashedPassword, updatedAt, userId],
    );

    return { success: true };
  } catch (err) {
    console.error('Erro no updateUser:', err.message);
    throw err;
  }
}

export async function userModelDelete(userId) {
  try {
    const db = await getBancoDeDadosUser();
    const resultado = await db.run('DELETE FROM users WHERE id = ?', [userId]);
    return resultado; // Pode retornar info como changes (quantos registros foram afetados)
  } catch (err) {
    console.error('Erro ao deletar usuário:', err.message);
    throw err;
  }
}

export async function userModelList() {
  try {
    const db = await getBancoDeDadosUser();
    const users = await db.all(
      'SELECT id, name, email, created_at, updated_at FROM users',
    );
    return users;
  } catch (err) {
    console.error('Erro ao buscar usuários:', err.message);
    throw err;
  }
}

export async function userModelListUser(userId, user) {
  try {
    const db = await getBancoDeDadosUser();
    const resultado = await db.get('SELECT * FROM users WHERE id = ?', [
      userId,
    ]);
    return resultado;
  } catch (err) {
    console.error('Erro ao selecionar usuário:', err.message);
    throw err;
  }
}

export async function getUserModel(email) {
  try {
    const db = await getBancoDeDadosUser();
    const resultado = await db.get('SELECT * FROM users WHERE email = ?', [
      email,
    ]);
    console.log('Email recebido no login:', email);
    return resultado;
  } catch (error) {
    console.error('Erro ao selecionar email:', err.message);
    throw err;
  }
}
