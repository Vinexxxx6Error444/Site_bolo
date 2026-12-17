const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ProductCard({ produto, onEscolher }) {
  return (
    <article className="card">
      {produto.imagem_url && <img src={produto.imagem_url} alt={produto.nome} />}
      <small>{produto.categoria}</small>
      <h3>{produto.nome}</h3>
      <p>{produto.descricao}</p>
      {produto.preco_decimal && <p><b>{moeda.format(produto.preco_decimal)}</b> (ilustrativo)</p>}
      <p>{produto.disponibilidade}</p>
      <button onClick={() => onEscolher(produto.id)}>Encomendar</button>
    </article>
  );
}
