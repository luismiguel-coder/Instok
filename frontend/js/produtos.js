/**
 * produtos.js
 * Lógica para listagem e CRUD simulado de produtos (UC02 a UC07).
 */

let isAdmin = false;

document.addEventListener('DOMContentLoaded', () => {
  const user = checkAuth();
  if (user) {
    document.getElementById('userNameDisplay').textContent = `${user.nome} (${user.perfil})`;
    isAdmin = user.perfil === 'admin';
  }

  // Ocultar controles de administrador para usuários comuns
  if (isAdmin) {
    document.getElementById('adminControls').style.display = 'block';
  } else {
    document.getElementById('thAcoes').style.display = 'none'; // Oculta a coluna de ações inteira
  }

  renderizarTabela();

  // Listener para submeter o form (Criar/Atualizar)
  document.getElementById('produtoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    salvarProduto();
  });
});

function renderizarTabela() {
  const produtos = getProdutos();
  const tbody = document.getElementById('produtosTableBody');
  tbody.innerHTML = '';
  
  // Roda a engine de IA antes de renderizar
  const analisesIA = AIEngine.analisarEstoque().analises;

  produtos.forEach(p => {
    // Formatação de badge para estoque
    let badgeClass = 'badge-success';
    if (p.quantidade < p.estoqueMinimo) badgeClass = 'badge-danger';
    
    // Formatar data (se existir)
    let dataFormatada = '-';
    if (p.validade) {
      const d = new Date(p.validade);
      // Ajuste fuso apenas para exibir no formato BR corretamente (mock visual)
      dataFormatada = d.toLocaleDateString('pt-BR', {timeZone: 'UTC'});
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${p.id}</td>
      <td class="fw-bold">${p.nome}</td>
      <td><span class="badge bg-secondary">${p.categoria}</span></td>
      <td><span class="badge ${badgeClass} fs-6">${p.quantidade}</span></td>
      <td>${p.estoqueMinimo}</td>
      <td>${dataFormatada}</td>
      <td>
        <span class="badge ${analisesIA[p.id].classeBadge}">
          ${analisesIA[p.id].statusRisco}
        </span>
      </td>
      <td class="text-center" style="display: ${isAdmin ? 'table-cell' : 'none'}">
        <button class="btn btn-sm btn-outline-primary btn-action" onclick="prepararEdicao(${p.id})" data-bs-toggle="modal" data-bs-target="#produtoModal">
          <i class="bi bi-pencil"></i> Editar
        </button>
        <button class="btn btn-sm btn-outline-danger btn-action" onclick="prepararExclusao(${p.id})" data-bs-toggle="modal" data-bs-target="#deleteModal">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function prepararNovoProduto() {
  document.getElementById('produtoForm').reset();
  document.getElementById('prodId').value = '';
  document.getElementById('produtoModalLabel').textContent = 'Novo Produto';
}

function prepararNovaCategoria() {
  // Ignorar caso clique no antigo botão acidentalmente
}

function prepararEdicao(id) {
  const produtos = getProdutos();
  const prod = produtos.find(p => p.id === id);
  if (prod) {
    document.getElementById('produtoModalLabel').textContent = 'Editar Produto';
    document.getElementById('prodId').value = prod.id;
    document.getElementById('prodNome').value = prod.nome;
    document.getElementById('prodCat').value = prod.categoria;
    document.getElementById('prodQtd').value = prod.quantidade;
    document.getElementById('prodMin').value = prod.estoqueMinimo;
    document.getElementById('prodVal').value = prod.validade || '';

    // Integracao IA na modal
    const analisesIA = AIEngine.analisarEstoque().analises;
    const iaData = analisesIA[id];
    const suggestionBox = document.getElementById('iaSuggestionBox');
    const suggestionText = document.getElementById('iaSuggestionText');
    const btnAplicarIA = document.getElementById('btnAplicarIA');

    if (iaData && iaData.sugestaoCompra > 0) {
      suggestionBox.classList.remove('d-none');
      suggestionText.innerHTML = `O estoque deste item se esgotará em <strong>${iaData.diasRestantes} dias</strong>! Sugerimos reposição imediata.`;
      btnAplicarIA.href = `movimentacoes.html?produto_id=${id}&qtd=${iaData.sugestaoCompra}&tipo=entrada`;
    } else {
      suggestionBox.classList.add('d-none');
    }
  }
}

function salvarProduto() {
  const idVal = document.getElementById('prodId').value;
  const produtos = getProdutos();
  
  const novoProduto = {
    id: idVal ? parseInt(idVal) : Date.now(), // gera um pseudo-id se for novo
    nome: document.getElementById('prodNome').value,
    categoria: document.getElementById('prodCat').value,
    quantidade: parseInt(document.getElementById('prodQtd').value),
    estoqueMinimo: parseInt(document.getElementById('prodMin').value),
    validade: document.getElementById('prodVal').value
  };

  if (idVal) {
    // Editando
    const index = produtos.findIndex(p => p.id === parseInt(idVal));
    if (index !== -1) {
      produtos[index] = novoProduto;
    }
  } else {
    // Criando
    produtos.push(novoProduto);
  }

  saveProdutos(produtos);
  
  // Fechar modal usando a API do Bootstrap
  const modalEl = document.getElementById('produtoModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  renderizarTabela();
}

function prepararExclusao(id) {
  document.getElementById('deleteProdId').value = id;
}

function confirmarExclusao() {
  const id = parseInt(document.getElementById('deleteProdId').value);
  let produtos = getProdutos();
  produtos = produtos.filter(p => p.id !== id);
  
  saveProdutos(produtos);

  const modalEl = document.getElementById('deleteModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  renderizarTabela();
}
