import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import OrderForm from './components/OrderForm.jsx';
import TrackingPanel from './components/TrackingPanel.jsx';
import { listarCategorias, listarProdutos } from './services/api.js';

const PASSOS = [
  ['Escolha o produto', 'Explore o catálogo e encontre a opção que combina com o momento.'],
  ['Envie a solicitação', 'Conte o que precisa, a quantidade e a data desejada.'],
  ['Aguarde a confirmação', 'A produção analisa os detalhes e confirma a possibilidade do pedido.'],
  ['Acompanhe o andamento', 'Veja o registro enviado nesta sessão no painel.'],
];
const PERGUNTAS = [
  'Qual dificuldade mais atrapalha sua rotina hoje?',
  'O que os clientes precisam saber antes de entrar em contato?',
  'Como gostaria de receber e acompanhar solicitações?',
  'Que conteúdo pode ser publicado no site?',
];

export default function App() {
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState('');
  const [produtos, setProdutos] = useState([]);
  const [todos, setTodos] = useState([]);
  const [produtoId, setProdutoId] = useState('');
  const [enviados, setEnviados] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    Promise.all([listarCategorias(), listarProdutos()])
      .then(([c, p]) => { setCategorias(c); setTodos(p); })
      .catch((e) => setErro(e.message));
  }, []);

  useEffect(() => {
    let atual = true;
    listarProdutos(categoria)
      .then((p) => atual && setProdutos(p))
      .catch((e) => setErro(e.message));
    return () => { atual = false; };
  }, [categoria]);

  const escolher = (id) => {
    setProdutoId(String(id));
    document.getElementById('pedido').scrollIntoView({ behavior: 'smooth' });
  };
  const atualizarStatus = (id, status) =>
    setEnviados((lista) => lista.map((p) => (p.id === id ? { ...p, status } : p)));

  return (
    <>
      <Header />
      <section className="capa">
        <h1>Bolos caseiros, pedidos sem complicação.</h1>
        <p>Conheça as opções e envie sua solicitação.</p>
        <a className="botao" href="#catalogo">Ver catálogo</a>
      </section>

      <section id="catalogo">
        <h2>Catálogo</h2>
        <div className="abas">
          {['', ...categorias.map((c) => c.nome)].map((c) => (
            <button key={c} aria-pressed={categoria === c} onClick={() => setCategoria(c)}>{c || 'Todos'}</button>
          ))}
        </div>
        {erro && <p className="erro">{erro}</p>}
        <div className="grade">{produtos.map((p) => <ProductCard key={p.id} produto={p} onEscolher={escolher} />)}</div>
      </section>

      <section id="como" className="branco">
        <h2>Simples, do primeiro olhar à última fatia.</h2>
        <div className="grade">
          {PASSOS.map(([t, d], i) => <article className="card" key={t}><em>0{i + 1}</em><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      <section id="pedido" className="escuro">
        <h2>Vamos preparar algo especial?</h2>
        <p>Sua mensagem é registrada como solicitação, não como encomenda confirmada.</p>
        <OrderForm produtos={todos} produtoId={produtoId} setProdutoId={setProdutoId}
          onEnviado={(p) => setEnviados((lista) => [p, ...lista])} />
      </section>

      <section id="acompanhar" className="branco">
        <h2>Clareza em cada etapa.</h2>
        <p>Exemplos e solicitações desta sessão. Pedidos de outras pessoas não aparecem.</p>
        <TrackingPanel enviados={enviados} atualizarStatus={atualizarStatus} />
      </section>

      <section id="projeto">
        <h2>Uma necessidade real, uma solução com propósito.</h2>
        <p>O Doce de Casa nasce da rotina de uma familiar que produz bolos caseiros: apresentar opções, orientar clientes e organizar solicitações.</p>
        <h3>Conversa com o familiar</h3>
        <ol>{PERGUNTAS.map((p) => <li key={p}>{p}</li>)}</ol>
      </section>
      <footer>Projeto acadêmico. Valores e disponibilidade são ilustrativos.</footer>
    </>
  );
}
