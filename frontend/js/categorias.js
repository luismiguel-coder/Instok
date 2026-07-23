/**
 * categorias.js
 * Lógica para listagem e CRUD simulado de categorias.
 */

let isAdmin = false;

document.addEventListener('DOMContentLoaded', () => {
  const user = checkAuth();
  if (user) {
    document.getElementById('userNameDisplay').textContent = `${user.nome} (${user.perfil})`;
    isAdmin = user.perfil === 'admin';
  }

  // Controle de Administrador
  if (isAdmin) {
    document.getElementById('adminControls').style.display = 'block';
  } else {
    document.getElementById('thAcoes').style.display = 'none';
  }

  renderizarTabela();

  // Listener para formulário
  document.getElementById('categoriaForm').addEventListener('submit', (e) => {
    e.preventDefault();
    salvarCategoria();
  });
});

function renderizarTabela() {
  const categorias = getCategorias();
  const tbody = document.getElementById('categoriasTableBody');
  tbody.innerHTML = '';

  categorias.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${c.id}</td>
      <td class="fw-bold">${c.nome}</td>
      <td class="text-center" style="display: ${isAdmin ? 'table-cell' : 'none'}">
        <button class="btn btn-sm btn-outline-primary me-2" onclick="prepararEdicao(${c.id})" data-bs-toggle="modal" data-bs-target="#categoriaModal">
          <i class="bi bi-pencil"></i> Editar
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="prepararExclusao(${c.id})" data-bs-toggle="modal" data-bs-target="#deleteModal">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function prepararNovaCategoria() {
  document.getElementById('categoriaForm').reset();
  document.getElementById('catId').value = '';
  document.getElementById('categoriaModalLabel').textContent = 'Nova Categoria';
}

function prepararEdicao(id) {
  const categorias = getCategorias();
  const cat = categorias.find(c => c.id === id);
  if (cat) {
    document.getElementById('categoriaModalLabel').textContent = 'Editar Categoria';
    document.getElementById('catId').value = cat.id;
    document.getElementById('catNome').value = cat.nome;
  }
}

function salvarCategoria() {
  const idVal = document.getElementById('catId').value;
  const categorias = getCategorias();
  
  const novaCategoria = {
    id: idVal ? parseInt(idVal) : Date.now(),
    nome: document.getElementById('catNome').value
  };

  if (idVal) {
    const index = categorias.findIndex(c => c.id === parseInt(idVal));
    if (index !== -1) categorias[index] = novaCategoria;
  } else {
    categorias.push(novaCategoria);
  }

  saveCategorias(categorias);
  
  const modalEl = document.getElementById('categoriaModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  renderizarTabela();
}

function prepararExclusao(id) {
  document.getElementById('deleteCatId').value = id;
}

function confirmarExclusao() {
  const id = parseInt(document.getElementById('deleteCatId').value);
  let categorias = getCategorias();
  categorias = categorias.filter(c => c.id !== id);
  
  saveCategorias(categorias);

  const modalEl = document.getElementById('deleteModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  renderizarTabela();
}
