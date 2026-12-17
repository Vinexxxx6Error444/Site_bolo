import { Router } from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';

const router = Router();

// Código de consulta: só quem fez o pedido recebe. Evita ler pedidos alheios trocando o id.
const gerarCodigo = (id) =>
  crypto.createHmac('sha256', process.env.APP_SECRET).update(String(id)).digest('hex').slice(0, 32);

const texto = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;

function dataValida(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) return false;
  const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bahia' });
  return v >= hoje;
}

router.post('/', async (req, res) => {
  const { nome, contato, produto_id, quantidade, data_desejada, observacoes = '' } = req.body ?? {};
  const erros = [];
  if (!texto(nome, 100)) erros.push('Informe seu nome (até 100 caracteres).');
  if (!texto(contato, 120)) erros.push('Informe um contato (até 120 caracteres).');
  if (!Number.isInteger(Number(produto_id)) || Number(produto_id) < 1) erros.push('Selecione um produto.');
  if (!Number.isInteger(Number(quantidade)) || quantidade < 1 || quantidade > 100) erros.push('Quantidade deve ser de 1 a 100.');
  if (!dataValida(data_desejada)) erros.push('Informe uma data válida, a partir de hoje.');
  if (typeof observacoes !== 'string' || observacoes.length > 1000) erros.push('Observações: até 1000 caracteres.');
  if (erros.length) return res.status(400).json({ erro: erros.join(' ') });

  const [produtos] = await db.execute('SELECT id FROM produtos WHERE id = ?', [Number(produto_id)]);
  if (!produtos.length) return res.status(400).json({ erro: 'Produto inexistente.' });

  const [r] = await db.execute(
    `INSERT INTO encomendas (produto_id, nome, contato, quantidade, data_desejada, observacoes)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [Number(produto_id), nome.trim(), contato.trim(), Number(quantidade), data_desejada, observacoes.trim()]
  );
  res.status(201).json({ id: r.insertId, codigo: gerarCodigo(r.insertId), status: 'Recebida' });
});

router.get('/:id', async (req, res) => {
  const recebido = Buffer.from(req.get('X-Codigo') ?? '');
  const esperado = Buffer.from(gerarCodigo(req.params.id));
  if (recebido.length !== esperado.length || !crypto.timingSafeEqual(recebido, esperado)) {
    return res.status(403).json({ erro: 'Código de consulta inválido.' });
  }
  const [linhas] = await db.execute(
    `SELECT e.id, p.nome AS produto, e.quantidade, e.data_desejada, e.status
     FROM encomendas e JOIN produtos p ON p.id = e.produto_id WHERE e.id = ?`,
    [req.params.id]
  );
  if (!linhas.length) return res.status(404).json({ erro: 'Encomenda não encontrada.' });
  res.json(linhas[0]);
});

export default router;
