const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Configuração de middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Caminho do banco de dados SQLite
const dbPath = path.join(__dirname, 'produtos.db');

// Criar conexão com SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('✗ Erro ao conectar ao banco de dados:', err.message);
  } else {
    console.log('✓ Conectado ao banco de dados SQLite');
    criarTabela();
  }
});

// Criar tabela se não existir
function criarTabela() {
  db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      descricao TEXT,
      categoria TEXT,
      preco REAL,
      criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('✗ Erro ao criar tabela:', err.message);
    } else {
      console.log('✓ Tabela de produtos criada/verificada com sucesso!');
    }
  });
}

// Rota GET - Listar todos os produtos
app.get('/api/produtos', (req, res) => {
  db.all('SELECT * FROM produtos ORDER BY criado_em DESC', [], (err, rows) => {
    if (err) {
      console.error('Erro ao buscar produtos:', err);
      return res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
    res.json(rows);
  });
});

// Rota POST - Cadastrar novo produto
app.post('/api/produtos', (req, res) => {
  const { nome, descricao, categoria, preco } = req.body;

  if (!nome) {
    return res.status(400).json({ error: 'Nome do produto é obrigatório' });
  }

  const stmt = db.prepare(
    'INSERT INTO produtos (nome, descricao, categoria, preco) VALUES (?, ?, ?, ?)'
  );

  stmt.run([nome, descricao || '', categoria || '', preco || 0], function(err) {
    if (err) {
      console.error('Erro ao criar produto:', err);
      return res.status(500).json({ error: 'Erro ao cadastrar produto' });
    }

    res.status(201).json({
      id: this.lastID,
      nome,
      descricao,
      categoria,
      preco,
      mensagem: 'Produto cadastrado com sucesso!'
    });
  });

  stmt.finalize();
});

// Inicializar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📁 Banco de dados: ${dbPath}\n`);
});

// Fechar conexão ao encerrar
process.on('SIGINT', () => {
  db.close(() => {
    console.log('\n✓ Banco de dados fechado');
    process.exit(0);
  });
});
