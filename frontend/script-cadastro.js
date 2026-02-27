const API_URL = 'http://localhost:3000/api';
const form = document.getElementById('formProduto');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const produto = {
    nome: document.getElementById('nome').value,
    descricao: document.getElementById('descricao').value,
    categoria: document.getElementById('categoria').value,
    preco: parseFloat(document.getElementById('preco').value) || 0
  };

  try {
    const response = await fetch(`${API_URL}/produtos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(produto)
    });

    const data = await response.json();

    if (response.ok) {
      mensagem.textContent = `✓ ${data.mensagem}`;
      mensagem.classList.remove('error');
      mensagem.classList.add('success');
      form.reset();

      // Redirecionar para listagem após 1.5 segundos
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    } else {
      throw new Error(data.error || 'Erro ao cadastrar produto');
    }
  } catch (error) {
    console.error('Erro:', error);
    mensagem.textContent = `✗ ${error.message}. Verifique se o servidor está rodando em http://localhost:3001`;
    mensagem.classList.remove('success');
    mensagem.classList.add('error');
  }
});
