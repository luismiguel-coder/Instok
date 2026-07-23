/**
 * movimentacoes.js
 * Lógica para registrar entrada e saída de produtos
 */

// Usamos um array em memória para simular o histórico desta sessão visualmente
let historicoSessao = [];

document.addEventListener('DOMContentLoaded', () => {
  const user = checkAuth();
  if (user) {
    document.getElementById('userNameDisplay').textContent = `${user.nome} (${user.perfil})`;
  }

  carregarSelectProdutos();

  // Verifica se existe alguma sugestão de IA vindo pela URL e preenche automaticamente
  const urlParams = new URLSearchParams(window.location.search);
  const aiProdId = urlParams.get('produto_id');
  const aiQtd = urlParams.get('qtd');
  const aiTipo = urlParams.get('tipo');

  if (aiProdId && aiQtd) {
    document.getElementById('movProduto').value = aiProdId;
    document.getElementById('movQtd').value = aiQtd;
    if (aiTipo === 'entrada') {
      document.getElementById('tipoEntrada').checked = true;
    }
    // Mostra um aviso proativo confirmando a automação da IA
    mostrarAlerta('🤖 Preenchimento Automático da IA: Confirme os dados e clique em Registrar.', 'info');
  }

  document.getElementById('movimentacaoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    registrarMovimentacao();
  });
});

function carregarSelectProdutos() {
  const produtos = getProdutos();
  const select = document.getElementById('movProduto');
  
  select.innerHTML = '<option value="" disabled selected>Selecione um produto...</option>';
  
  produtos.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = `${p.nome} (Estoque: ${p.quantidade})`;
    select.appendChild(option);
  });
}

function mostrarAlerta(msg, tipo) {
  const alertaEl = document.getElementById('movAlerta');
  alertaEl.className = `alert alert-${tipo}`;
  alertaEl.textContent = msg;
  alertaEl.classList.remove('d-none');
  
  setTimeout(() => {
    alertaEl.classList.add('d-none');
  }, 4000);
}

function registrarMovimentacao() {
  const idProduto = parseInt(document.getElementById('movProduto').value);
  const tipoElement = document.querySelector('input[name="movTipo"]:checked');
  const quantidade = parseInt(document.getElementById('movQtd').value);

  if (!idProduto || !tipoElement || isNaN(quantidade) || quantidade <= 0) {
    mostrarAlerta('Preencha os campos corretamente.', 'danger');
    return;
  }

  const tipo = tipoElement.value;
  const produtos = getProdutos();
  const index = produtos.findIndex(p => p.id === idProduto);

  if (index === -1) {
    mostrarAlerta('Produto não encontrado.', 'danger');
    return;
  }

  const produto = produtos[index];

  if (tipo === 'saida' && produto.quantidade < quantidade) {
    mostrarAlerta(`Estoque insuficiente! Você só tem ${produto.quantidade} unidades.`, 'warning');
    return;
  }

  // Atualizar estoque do produto
  if (tipo === 'entrada') {
    produto.quantidade += quantidade;
  } else {
    produto.quantidade -= quantidade;
  }

  // Salvar no localStorage
  produtos[index] = produto;
  saveProdutos(produtos);

  // Registrar histórico em memória
  historicoSessao.unshift({
    nomeProduto: produto.nome,
    tipo: tipo,
    quantidade: quantidade,
    data: new Date().toLocaleString('pt-BR')
  });

  // Atualizar UI
  carregarSelectProdutos();
  renderizarHistorico();
  document.getElementById('movimentacaoForm').reset();
  mostrarAlerta(`Movimentação registrada com sucesso!`, 'success');
}

function renderizarHistorico() {
  const tbody = document.getElementById('historicoTableBody');
  tbody.innerHTML = '';

  if (historicoSessao.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Nenhuma movimentação registrada na sessão.</td></tr>';
    return;
  }

  historicoSessao.forEach(m => {
    const icon = m.tipo === 'entrada' 
      ? '<i class="bi bi-arrow-down-circle text-success"></i> Entrada'
      : '<i class="bi bi-arrow-up-circle text-danger"></i> Saída';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.nomeProduto}</td>
      <td>${icon}</td>
      <td class="fw-bold">${m.quantidade}</td>
      <td class="text-muted small">${m.data}</td>
    `;
    tbody.appendChild(tr);
  });
}
