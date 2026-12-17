CREATE DATABASE IF NOT EXISTS doce_de_casa CHARACTER SET utf8mb4;
USE doce_de_casa;

CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(80) NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria_id INT NOT NULL,
  nome VARCHAR(120) NOT NULL,
  descricao TEXT,
  preco_decimal DECIMAL(10,2),
  disponibilidade VARCHAR(80),
  imagem_url VARCHAR(500),
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);
CREATE TABLE IF NOT EXISTS encomendas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  produto_id INT NOT NULL,
  nome VARCHAR(100) NOT NULL,
  contato VARCHAR(120) NOT NULL,
  quantidade INT NOT NULL,
  data_desejada DATE NOT NULL,
  observacoes TEXT,
  status ENUM('Recebida','Em análise','Confirmada','Concluída') DEFAULT 'Recebida',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- Dados ilustrativos (podem ser executados mais de uma vez)
INSERT IGNORE INTO categorias (id, nome) VALUES (1,'bolos'), (2,'tortas');
INSERT IGNORE INTO produtos (id, categoria_id, nome, descricao, preco_decimal, disponibilidade) VALUES
 (1,1,'Bolo de chocolate','Massa de chocolate com cobertura cremosa.',45.00,'Sob encomenda'),
 (2,2,'Torta de maçã','Maçãs com canela em massa amanteigada.',50.00,'Sob encomenda'),
 (3,1,'Bolo para celebrar','Bolo decorado para aniversários e festas.',90.00,'Sob consulta');
