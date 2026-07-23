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

  // ========== INTEGRAÇÃO COM INSTOCK AI ==========
  const iaResult = AIEngine.analisarEstoque();
  const alertasListIA = document.getElementById('aiAlertsList');
  const recomendationListIA = document.getElementById('aiRecomendationList');
  
  alertasListIA.innerHTML = '';
  recomendationListIA.innerHTML = '';

  let temRecomendacao = false;
  
  if (iaResult.insightsGlobais.length === 0) {
    alertasListIA.innerHTML = '<li><i class="bi bi-check-circle-fill text-success"></i> Estoque estabilizado. Nenhum risco detectado.</li>';
  } else {
    iaResult.insightsGlobais.forEach(insight => {
      const icone = insight.tipo === 'ruptura' ? '<i class="bi bi-exclamation-triangle-fill text-danger"></i>' : '<i class="bi bi-info-circle-fill text-warning"></i>';
      alertasListIA.innerHTML += `<li class="mb-2">${icone} ${insight.mensagem}</li>`;
      
      // Gera recomendação se houver sugestão de compra
      const dadosAnalise = iaResult.analises[insight.produtoId];
      if (dadosAnalise && dadosAnalise.sugestaoCompra > 0) {
        temRecomendacao = true;
        const produtosRec = getProdutos();
        const nomeProd = produtosRec.find(p => p.id === insight.produtoId)?.nome || `Produto #${insight.produtoId}`;
        
        recomendationListIA.innerHTML += `
          <li class="mb-2 p-2 border rounded bg-light">
            <span class="ai-badge me-2">Recomendação IA</span> 
            Solicitar reposição de <strong>${dadosAnalise.sugestaoCompra} unidades</strong> do item <strong>${nomeProd}</strong>.
            <br>
            <a href="movimentacoes.html?produto_id=${insight.produtoId}&qtd=${dadosAnalise.sugestaoCompra}&tipo=entrada" class="btn btn-sm btn-outline-primary mt-1">
              🤖 Agendar Entrada
            </a>
          </li>`;
      }
    });
  }

  if (!temRecomendacao) {
    recomendationListIA.innerHTML = '<li class="text-muted">Nenhuma reposição urgente sugerida no momento.</li>';
  }
  // ===============================================

  // Atualizar a UI Convencional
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
