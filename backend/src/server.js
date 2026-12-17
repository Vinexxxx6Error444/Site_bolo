import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import categorias from './routes/categorias.js';
import produtos from './routes/produtos.js';
import encomendas from './routes/encomendas.js';

if (!process.env.APP_SECRET) throw new Error('Defina APP_SECRET no arquivo backend/.env');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/categorias', categorias);
app.use('/api/produtos', produtos);
app.use('/api/encomendas', encomendas);

app.use((erro, req, res, next) => {
  console.error(erro);
  const status = erro.status || 500;
  res.status(status).json({ erro: status < 500 ? 'Requisição inválida.' : 'Erro interno no servidor.' });
});

const porta = process.env.PORT || 3001;
app.listen(porta, () => console.log(`API em http://localhost:${porta}`));
