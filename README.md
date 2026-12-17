# Site_bolo


<div align="center">

# 🍰 Doce de Casa

**Bolos caseiros, pedidos sem complicação.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)


</div>

## ✨ Sobre o projeto
Site full-stack para apresentar bolos caseiros e registrar solicitações de encomenda.

- 🧁 Catálogo com filtro por categoria
- 📝 Formulário de encomenda com validação
- 📦 Acompanhamento do status do pedido
- 🔒 Consulta protegida por código

```mermaid
flowchart LR
    A[⚛️ React] -->|requisições| B[🟢 Node.js + Express]
    B --> C[(🐬 MySQL)]
```

## 📋 Requisitos
- Node.js 20 ou superior
- MySQL 8 (ou MariaDB)

## 🚀 Como executar

### 1. Banco de dados
Na raiz do projeto, entre no MySQL como root:

    mysql -u root -p --default-character-set=utf8mb4

Dentro dele (troque a senha):

    SOURCE database/schema.sql;
    CREATE USER 'doce'@'localhost' IDENTIFIED BY 'troque_esta_senha';
    GRANT SELECT, INSERT, UPDATE ON doce_de_casa.* TO 'doce'@'localhost';

No MySQL Workbench, também é possível abrir `database/schema.sql` e executar tudo.

### 2. Back-end

    cd backend
    npm install
    cp .env.example .env     # no Windows (CMD): copy .env.example .env
    npm run dev

Antes de iniciar, edite o `.env` com a sua senha e um `APP_SECRET` aleatório.

### 3. Front-end (em outro terminal)

    cd frontend
    npm install
    npm run dev

Abra http://localhost:5173

## ⚙️ Variáveis de ambiente (backend/.env)
| Variável | Uso |
|---|---|
| PORT | Porta da API (mantenha 3001, usada pelo front-end) |
| DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME | Conexão com o MySQL |
| APP_SECRET | Gera o código de consulta de cada pedido |
| CORS_ORIGIN | Opcional; padrão http://localhost:5173 |

## 🔌 API
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/categorias | Lista categorias |
| GET | /api/produtos?categoria=bolos | Lista produtos |
| GET | /api/produtos/:id | Detalha um produto |
| POST | /api/encomendas | Registra solicitação e devolve `id` e `codigo` |
| GET | /api/encomendas/:id | Consulta status; exige o cabeçalho `X-Codigo` |

Para mudar o status de um pedido (feito pela produção, direto no banco):

    UPDATE encomendas SET status = 'Confirmada' WHERE id = 1;

## 💬 Validação com o familiar (respostas simuladas)
As respostas abaixo são fictícias, criadas para demonstrar o projeto. Substitua pelas reais após a conversa.

1. **Qual dificuldade mais atrapalha sua rotina hoje?**
   Responder várias vezes as mesmas perguntas sobre sabores e preços e perder pedidos no meio das conversas.
2. **O que os clientes precisam saber antes de entrar em contato?**
   Os sabores, o preço aproximado e que o pedido deve ser feito com pelo menos 3 dias de antecedência.
3. **Como gostaria de receber e acompanhar solicitações?**
   Em um só lugar, com nome, contato, data e o status de cada pedido.
4. **Que conteúdo pode ser publicado no site?**
   Produtos, descrições, preços aproximados e o passo a passo para encomendar.

Produtos e preços atuais são ilustrativos.
