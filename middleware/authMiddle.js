import jwt from 'jsonwebtoken';
import { SECRET_KEY } from '../config/env.js';

export const autenticarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  console.log('Authorization Header:', req.headers['authorization']);

  if (!token) {
    console.log('Nenhum token fornecido!');
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  try {
    jwt.verify(token, SECRET_KEY, (err, user) => {
      if (err) {
        return res.status(403).json({ error: 'Token inválido' });
      }

      req.user = user;
      next();
    });
  } catch (err) {
    console.log(err);
  }
};
