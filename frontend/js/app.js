/**
 * app.js
 * Mocks de dados e funções globais para simular o backend.
 */

// Simulação de banco de dados no LocalStorage
const initializeMocks = () => {
  if (!localStorage.getItem('instock_produtos')) {
    const produtosMock = [
      { id: 1, nome: "Notebook Dell Inspiron", categoria: "Eletrônicos", quantidade: 5, estoqueMinimo: 10, validade: "", giroDiario: 1 },
      { id: 2, nome: "Cadeira de Escritório", categoria: "Móveis", quantidade: 15, estoqueMinimo: 5, validade: "", giroDiario: 0.5 },
      { id: 3, nome: "Monitor LG 24'", categoria: "Eletrônicos", quantidade: 8, estoqueMinimo: 10, validade: "", giroDiario: 2 },
      { id: 4, nome: "Tinta de Impressora Preto", categoria: "Suprimentos", quantidade: 2, estoqueMinimo: 5, validade: "2026-12-01", giroDiario: 1 },
      { id: 5, nome: "Álcool em Gel 5L", categoria: "Limpeza", quantidade: 20, estoqueMinimo: 10, validade: "2026-08-15", giroDiario: 3 } // Próximo da validade
    ];
    localStorage.setItem('instock_produtos', JSON.stringify(produtosMock));
  }

  if (!localStorage.getItem('instock_categorias')) {
    const categoriasMock = [
      { id: 1, nome: "Eletrônicos" },
      { id: 2, nome: "Móveis" },
      { id: 3, nome: "Suprimentos" },
      { id: 4, nome: "Limpeza" }
    ];
    localStorage.setItem('instock_categorias', JSON.stringify(categoriasMock));
  }

  if (!localStorage.getItem('instock_movimentacoes')) {
    localStorage.setItem('instock_movimentacoes', JSON.stringify([]));
  }
};

// Funções para manipular produtos e categorias
const getProdutos = () => JSON.parse(localStorage.getItem('instock_produtos')) || [];
const saveProdutos = (produtos) => localStorage.setItem('instock_produtos', JSON.stringify(produtos));

const getCategorias = () => JSON.parse(localStorage.getItem('instock_categorias')) || [];
const saveCategorias = (categorias) => localStorage.setItem('instock_categorias', JSON.stringify(categorias));

// Função global para verificar sessão
const checkAuth = () => {
  const user = localStorage.getItem('instock_user');
  if (!user && !window.location.pathname.includes('index.html')) {
    window.location.href = 'index.html';
  }
  return user ? JSON.parse(user) : null;
};

const logout = () => {
  localStorage.removeItem('instock_user');
  window.location.href = 'index.html';
};

// Inicializa mocks se não existirem
initializeMocks();
