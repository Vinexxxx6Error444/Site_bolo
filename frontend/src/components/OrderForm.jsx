import { useState } from 'react';
import { criarEncomenda } from '../services/api.js';

const vazio = { nome: '', contato: '', quantidade: 1, data_desejada: '', observacoes: '' };

export default function OrderForm({ produtos, produtoId, setProdutoId, onEnviado }) {
  const [form, setForm] = useState(vazio);
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const hoje = new Date().toLocaleDateString('en-CA');
  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setAviso(null);
    try {
      const r = await criarEncomenda({ ...form, produto_id: Number(produtoId), quantidade: Number(form.quantidade) });
      const produto = produtos.find((p) => p.id === Number(produtoId));
      onEnviado({ id: r.id, codigo: r.codigo, status: r.status, produto: produto.nome, data: form.data_desejada });
      setForm(vazio);
      setProdutoId('');
      setAviso({ ok: true, texto: `Solicitação nº ${r.id} recebida. Ela ainda precisa ser confirmada.` });
    } catch (erro) {
      setAviso({ ok: false, texto: erro.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h3>Solicitar encomenda</h3>
      <small>Campos marcados com * são obrigatórios.</small>
      <div className="dupla">
        <label>Seu nome *<input name="nome" value={form.nome} onChange={mudar} maxLength="100" required placeholder="Como podemos chamar você?" /></label>
        <label>Contato (e-mail ou telefone) *<input name="contato" value={form.contato} onChange={mudar} maxLength="120" required placeholder="Para retornarmos seu pedido" /></label>
        <label>Produto *
          <select value={produtoId} onChange={(e) => setProdutoId(e.target.value)} required>
            <option value="">Selecione um produto</option>
            {produtos.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </label>
        <label>Quantidade *<input type="number" name="quantidade" min="1" max="100" value={form.quantidade} onChange={mudar} required /></label>
      </div>
      <label>Data desejada *<input type="date" name="data_desejada" min={hoje} value={form.data_desejada} onChange={mudar} required /></label>
      <label>Observações<textarea name="observacoes" rows="3" maxLength="1000" value={form.observacoes} onChange={mudar} placeholder="Conte mais detalhes sobre a ocasião ou o pedido" /></label>
      <button disabled={enviando}>{enviando ? 'Enviando...' : 'Enviar solicitação →'}</button>
      {aviso && <p role="status" className={aviso.ok ? 'ok' : 'erro'}>{aviso.texto}</p>}
    </form>
  );
}
