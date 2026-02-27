# 📦 Sistema de Cadastro de Produtos

Um projeto completo com **Frontend** (HTML/CSS/JS), **Backend** (Node.js/Express) e **Banco de Dados** (MySQL).

## 🗂️ Estrutura do Projeto

```
primeira atividade/
├── frontend/              # Páginas HTML, CSS e JavaScript
│   ├── index.html         # Página de listagem de produtos
│   ├── cadastro.html      # Página de cadastro de produtos
│   ├── styles.css         # Estilos globais
│   ├── script.js          # JavaScript para listagem
│   └── script-cadastro.js # JavaScript para cadastro
│
├── backend/               # Servidor Node.js
│   ├── server.js          # Arquivo principal do servidor
│   └── package.json       # Dependências do projeto
│
└── README.md              # Este arquivo
```

## 📋 Requisitos

- **Node.js** (v14+)
- **MySQL** (rodando localmente)

## 🚀 Como Executar

### 1. Instalar Dependências do Backend

```bash
cd backend
npm install
```

### 2. Iniciar o Servidor Backend

No terminal, na pasta `backend`, execute:

```bash
npm start
```

Você deve ver:
```
🚀 Servidor rodando em http://localhost:3001
✓ Banco de dados web_03tb criado/verificado!
✓ Tabela de produtos criada/verificada com sucesso!
```

**Nota:** Se receber erro de conexão com MySQL:
- Certifique-se que o MySQL está rodando
- Verifique credenciais: usuário `root` sem senha

### 3. Abrir o Frontend

**Opção A:** Clique com o botão direito em `frontend/index.html` → "Abrir com" → navegador

**Opção B:** Se tiver servidor local (Live Server, Five Server, etc):
- Abra na pasta `frontend` e inicie o servidor

## 📱 Funcionalidades

### Página de Listagem (`index.html`)
- Exibe todos os produtos cadastrados em cards
- Mostra nome, descrição, categoria e preço
- Data de criação do produto
- Atualização automática a cada 5 segundos

### Página de Cadastro (`cadastro.html`)
- Formulário para adicionar novos produtos
- Campos: Nome (obrigatório), Descrição, Categoria, Preço
- Validação no frontend
- Redirecionamento automático após cadastro

## 🔗 Rotas da API

### GET `/api/produtos`
Retorna lista de todos os produtos

**Exemplo:**
```json
[
  {
    "id": 1,
    "nome": "Homem Aranha",
    "descricao": "Filme de ação",
    "categoria": "filme",
    "preco": 29.90,
    "criado_em": "2026-02-27T10:30:00.000Z"
  }
]
```

### POST `/api/produtos`
Cadastra um novo produto

**Body (JSON):**
```json
{
  "nome": "Homem Aranha",
  "descricao": "Filme de ação",
  "categoria": "filme",
  "preco": 29.90
}
```

**Resposta:**
```json
{
  "id": 1,
  "nome": "Homem Aranha",
  "descricao": "Filme de ação",
  "categoria": "filme",
  "preco": 29.90,
  "mensagem": "Produto cadastrado com sucesso!"
}
```

## 💾 Banco de Dados

### Banco: `web_03tb`

### Tabela: `produtos`

```sql
CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  categoria VARCHAR(50),
  preco DECIMAL(10, 2),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Troubleshooting

| Erro | Solução |
|------|---------|
| **Erro de conexão com MySQL** | Inicie o MySQL e certifique-se que está rodando |
| **Porta 3001 já em uso** | Mude a porta em `server.js` ou encerre a aplicação usando a porta |
| **CORS bloqueado (Frontend)** | O backend permite requisições de qualquer origem (`*`) |
| **Formulário não envia** | Verifique se o servidor está rodando em http://localhost:3001 |

## 📝 Categorias Disponíveis

- Filme
- Música
- Livro
- Jogo
- Outro

## 🎨 Design

- Interface moderna e responsiva
- Mobile-friendly
- Cores consistentes
- Animações suaves

## 📦 Dependências do Backend

- **express** - Framework web
- **mysql2** - Driver MySQL
- **cors** - Permitir requisições cross-origin
- **body-parser** - Parser para JSON/Form data

## 📄 Licença

ISC

---

**Desenvolvido com ❤️ para a aula de desenvolvimento web**
