import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const [linhas] = await db.query('SELECT id, nome FROM categorias ORDER BY nome');
  res.json(linhas);
});

export default router;
