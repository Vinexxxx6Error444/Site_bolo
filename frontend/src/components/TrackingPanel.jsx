import { useState } from 'react';
import { consultarEncomenda } from '../services/api.js';

const STATUS = ['Recebida', 'Em análise', 'Confirmada', 'Concluída'];
const EXEMPLOS = [
  { produto: 'Bolo de chocolate', data: '12/06', status: 'Recebida' },
  { produto: 'Torta de maçã', data: '14/06', status: 'Em análise' },
  { produto: 'Bolo para celebrar', data: '18/06', status: 'Confirmada' },
  { produto: 'Bolo de chocolate', data: '08/06', status: 'Concluída' },
];

export default function TrackingPanel({ enviados, atualizarStatus }) {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('Todos');
  const [erro, setErro] = useState('');

  const itens = [
    ...enviados.map((p) => ({ ...p, data: p.data.split('-').reverse().join('/') })),
    ...EXEMPLOS,
  ].filter((p) => p.produto.toLowerCase().includes(busca.toLowerCase()) && (filtro === 'Todos' || p.status === filtro));

  async function atualizar(pedido) {
    setErro('');
    try {
      const atual = await consultarEncomenda(pedido.id, pedido.codigo);
      atualizarStatus(pedido.id, atual.status);
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <div className="painel">
      <div className="filtros">
        <input aria-label="Buscar por produto" placeholder="Buscar por produto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
        <select aria-label="Filtrar por status" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          {['Todos', ...STATUS].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {itens.map((p, i) => (
        <div className="linha" key={p.id ?? `ex-${i}`}>
          <div><b>{p.produto}</b><small>{p.id ? `Sua solicitação nº ${p.id}` : 'Pedido fictício para demonstração'}</small></div>
          <span>{p.data}</span>
          <span className={`selo s${STATUS.indexOf(p.status)}`}>{p.status}</span>
          {p.id ? <button onClick={() => atualizar(p)}>Atualizar</button> : <span>Exemplo</span>}
        </div>
      ))}
      {!itens.length && <p>Nenhuma solicitação encontrada.</p>}
      {erro && <p className="erro">{erro}</p>}
    </div>
  );
}
