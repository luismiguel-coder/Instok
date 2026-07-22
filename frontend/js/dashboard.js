/**
 * dashboard.js
 * Lógica para popular os cards e alertas proativos do dashboard
 */

document.addEventListener('DOMContentLoaded', () => {
  // Verifica autenticação
  const user = checkAuth();
  if (user) {
    document.getElementById('userNameDisplay').textContent = `${user.nome} (${user.perfil})`;
  }

  const produtos = getProdutos();

  // Calcular métricas
  const total = produtos.length;
  
  let countBaixo = 0;
  let countVencendo = 0;
  const alertas = [];

  // Lógica simples para validar data de vencimento (menos de 30 dias)
  const hoje = new Date();
  const trintaDiasFrente = new Date();
  trintaDiasFrente.setDate(hoje.getDate() + 30);

  produtos.forEach(p => {
    // Verifica estoque mínimo
    if (p.quantidade < p.estoqueMinimo) {
      countBaixo++;
      alertas.push({
        tipo: 'danger',
        msg: `O produto <strong>${p.nome}</strong> está com estoque crítico (${p.quantidade} und). O mínimo é ${p.estoqueMinimo}.`
      });
    }

    // Verifica vencimento
    if (p.validade) {
      const dataValidade = new Date(p.validade);
      if (dataValidade <= trintaDiasFrente && dataValidade >= hoje) {
        countVencendo++;
        alertas.push({
          tipo: 'warning',
          msg: `O produto <strong>${p.nome}</strong> vencerá em breve (${dataValidade.toLocaleDateString('pt-BR')}).`
        });
      } else if (dataValidade < hoje) {
        countVencendo++;
        alertas.push({
          tipo: 'danger',
          msg: `O produto <strong>${p.nome}</strong> já está VENCIDO desde ${dataValidade.toLocaleDateString('pt-BR')}!`
        });
      }
    }
  });

  // Atualizar a UI
  document.getElementById('totalProdutos').textContent = total;
  document.getElementById('estoqueBaixo').textContent = countBaixo;
  document.getElementById('proxVencimento').textContent = countVencendo;

  const alertasList = document.getElementById('alertasList');
  alertasList.innerHTML = '';

  if (alertas.length === 0) {
    alertasList.innerHTML = '<li class="list-group-item text-success">Nenhum alerta crítico no momento. Tudo certo!</li>';
  } else {
    alertas.forEach(alerta => {
      alertasList.innerHTML += `
        <li class="list-group-item">
          <span class="badge bg-${alerta.tipo} me-2">Aviso</span> ${alerta.msg}
        </li>
      `;
    });
  }
});
