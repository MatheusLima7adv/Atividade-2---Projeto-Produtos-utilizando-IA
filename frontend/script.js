const API_URL = 'http://localhost:3000/api';

// Função para carregar produtos
async function carregarProdutos() {
  const container = document.getElementById('produtos-container');
  const loading = document.getElementById('loading');
  const errorDiv = document.getElementById('error');

  try {
    loading.style.display = 'block';
    errorDiv.classList.remove('show');
    
    const response = await fetch(`${API_URL}/produtos`);
    
    if (!response.ok) {
      throw new Error('Erro ao carregar produtos');
    }

    const produtos = await response.json();
    loading.style.display = 'none';

    if (produtos.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Nenhum produto cadastrado</h3>
          <p>Clique em <a href="cadastro.html">Cadastrar Produto</a> para adicionar o primeiro produto!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = produtos.map(produto => `
      <div class="produto-card">
        <h3>${produto.nome}</h3>
        ${produto.categoria ? `<span class="categoria">${produto.categoria}</span>` : ''}
        ${produto.descricao ? `<p>${produto.descricao}</p>` : ''}
        <div class="produto-preco">R$ ${parseFloat(produto.preco || 0).toFixed(2)}</div>
        <div class="produto-data">${new Date(produto.criado_em).toLocaleDateString('pt-BR')}</div>
      </div>
    `).join('');

  } catch (error) {
    console.error('Erro:', error);
    loading.style.display = 'none';
    errorDiv.textContent = 'Erro ao carregar produtos. Verifique se o servidor está rodando.';
    errorDiv.classList.add('show');
  }
}

// Carregar produtos ao iniciar a página
document.addEventListener('DOMContentLoaded', carregarProdutos);

// Recarregar a cada 5 segundos
setInterval(carregarProdutos, 5000);
