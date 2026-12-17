import { Router } from 'express';
import { db } from '../db.js';

const router = Router();
const SELECT = `SELECT p.*, c.nome AS categoria
  FROM produtos p JOIN categorias c ON c.id = p.categoria_id`;

router.get('/', async (req, res) => {
  const { categoria } = req.query;
  const [linhas] = categoria
    ? await db.execute(`${SELECT} WHERE c.nome = ? ORDER BY p.id`, [String(categoria)])
    : await db.query(`${SELECT} ORDER BY p.id`);
  res.json(linhas);
});

router.get('/:id', async (req, res) => {
  const [linhas] = await db.execute(`${SELECT} WHERE p.id = ?`, [req.params.id]);
  if (!linhas.length) return res.status(404).json({ erro: 'Produto não encontrado.' });
  res.json(linhas[0]);
});

export default router;
