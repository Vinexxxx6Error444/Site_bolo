async function pedir(url, opcoes) {
  const resposta = await fetch(url, opcoes);
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.erro || 'Não foi possível falar com o servidor.');
  return dados;
}

export const listarCategorias = () => pedir('/api/categorias');
export const listarProdutos = (categoria) =>
  pedir('/api/produtos' + (categoria ? `?categoria=${encodeURIComponent(categoria)}` : ''));
export const criarEncomenda = (dados) =>
  pedir('/api/encomendas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
export const consultarEncomenda = (id, codigo) =>
  pedir(`/api/encomendas/${id}`, { headers: { 'X-Codigo': codigo } });
