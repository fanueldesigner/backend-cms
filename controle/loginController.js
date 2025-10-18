import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getUserModel } from '../models/userModel.js';
import { SECRET_KEY } from '../config/env.js';

export async function loginController(req, res) {
  const { email, password } = req.body;

  try {
    const user = await getUserModel(email);
    if (!user)
      return res.status(401).json({ error: 'Usuário não encontrado haha.' });

    const verificarSenha = await bcrypt.compare(password, user.password);
    if (!verificarSenha)
      return res.status(401).json({ error: 'Senha incorreta.' });

    //Gerar TOKEN
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      SECRET_KEY,
      { expiresIn: '1h' },
    );

    res.json({ token });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Erro no login.' });
  }
}
