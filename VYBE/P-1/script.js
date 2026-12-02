const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com o PostgreSQL
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'vybe_db',
  password: 'SUA_SENHA_AQUI', // <-- Coloque a senha do seu PostgreSQL
  port: 5432,
});

// ==========================================
// ROTAS DE CLIENTES
// ==========================================
app.get('/clientes', async (req, res) => {
  const result = await pool.query('SELECT * FROM clientes ORDER BY id DESC');
  res.json(result.rows);
});

app.post('/clientes', async (req, res) => {
  const { nome, contato, data_nascimento } = req.body;
  const result = await pool.query(
    'INSERT INTO clientes (nome, contato, data_nascimento) VALUES ($1, $2, $3) RETURNING *',
    [nome, contato, data_nascimento]
  );
  res.json(result.rows[0]);
});

// ==========================================
// ROTAS DE FESTAS E INGRESSOS
// ==========================================
app.get('/festas', async (req, res) => {
  const festas = await pool.query('SELECT * FROM festas ORDER BY id ASC');
  const ingressos = await pool.query('SELECT * FROM ingressos ORDER BY id ASC');
  
  // Junta cada festa com seus respectivos ingressos
  const dados = festas.rows.map(festa => ({
    ...festa,
    ingressos: ingressos.rows.filter(ing => ing.festa_id === festa.id)
  }));
  
  res.json(dados);
});

app.post('/festas', async (req, res) => {
  const { nome, local_horario, descricao, destaque } = req.body;
  const result = await pool.query(
    'INSERT INTO festas (nome, local_horario, descricao, destaque) VALUES ($1, $2, $3, $4) RETURNING *',
    [nome, local_horario, descricao || '', destaque || false]
  );
  res.json(result.rows[0]);
});

app.post('/ingressos', async (req, res) => {
  const { festa_id, tipo, preco, estoque } = req.body;
  const result = await pool.query(
    'INSERT INTO ingressos (festa_id, tipo, preco, estoque) VALUES ($1, $2, $3, $4) RETURNING *',
    [festa_id, tipo, preco, estoque]
  );
  res.json(result.rows[0]);
});

// ==========================================
// ROTA DE COMPRA (SALVA VENDA E BAIXA ESTOQUE)
// ==========================================
app.post('/comprar', async (req, res) => {
  const { cliente_id, itens, forma_pagamento } = req.body;

  try {
    await pool.query('BEGIN'); // Inicia transação segura no PostgreSQL

    for (const item of itens) {
      // 1. Desconta 1 do estoque
      const updateEstoque = await pool.query(
        'UPDATE ingressos SET estoque = estoque - 1 WHERE id = $1 AND estoque > 0 RETURNING *',
        [item.ingressoId]
      );

      if (updateEstoque.rowCount === 0) {
        throw new Error(`Ingresso esgotado: ${item.titulo}`);
      }

      // 2. Registra na tabela vendas
      await pool.query(
        'INSERT INTO vendas (cliente_id, ingresso_id, forma_pagamento, valor_total) VALUES ($1, $2, $3, $4)',
        [cliente_id, item.ingressoId, forma_pagamento, item.preco]
      );
    }

    await pool.query('COMMIT');
    res.json({ sucesso: true, mensagem: 'Compra registrada no PostgreSQL!' });
  } catch (erro) {
    await pool.query('ROLLBACK');
    res.status(400).json({ sucesso: false, erro: erro.message });
  }
});

app.listen(3000, () => {
  console.log('🚀 Servidor VYBE rodando em http://localhost:3000');
});