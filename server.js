import express from 'express';
import userRoutes from './rotas/userRoutes.js';
import restrictRouter from './rotas/restrictRoutes.js';
import path from 'path';

const app = express();
app.use(express.json());

// server.js (Node/Express)
import cors from 'cors';
app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
  res.send('OK!!');
});

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/api/usuario', userRoutes);
app.use('/api/restrito/', restrictRouter);

app.listen(3000, () => console.log('servidor rodando...'));
