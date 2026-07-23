/**
 * aiEngineSim.js
 * Módulo de Inteligência Artificial Preditiva (Simulado)
 * Calcula dias de esgotamento, sugere compras e classifica riscos.
 */

const AIEngine = {
  
  analisarEstoque: function() {
    const produtos = getProdutos();
    const insights = [];
    let analisesIndividuais = {};

    produtos.forEach(p => {
      // Fallback para giroDiario caso não exista no localStorage do usuario
      const giroDiario = p.giroDiario || 1.5; 
      
      // 1. Previsão de Esgotamento
      const diasRestantes = p.quantidade > 0 ? Math.floor(p.quantidade / giroDiario) : 0;
      
      // 2. Classificação de Risco Preditivo
      let statusRisco = 'Seguro';
      let classeBadge = 'badge-success';
      
      if (diasRestantes < 5 || p.quantidade < p.estoqueMinimo) {
        statusRisco = 'Ruptura Iminente';
        classeBadge = 'badge-danger';
        insights.push({
          tipo: 'ruptura',
          mensagem: `O produto <strong>${p.nome}</strong> esgotará em aproximadamente ${diasRestantes} dias com o ritmo atual.`,
          produtoId: p.id
        });
      } else if (p.quantidade > (p.estoqueMinimo * 3)) {
        statusRisco = 'Excesso / Encalhe';
        classeBadge = 'badge-warning';
        insights.push({
          tipo: 'excesso',
          mensagem: `Possível excesso detectado no produto <strong>${p.nome}</strong>. O giro está baixo para a quantidade armazenada.`,
          produtoId: p.id
        });
      }

      // 3. Sugestão Automática de Reposição
      let sugestaoCompra = 0;
      if (statusRisco === 'Ruptura Iminente' || p.quantidade <= p.estoqueMinimo) {
        sugestaoCompra = (p.estoqueMinimo * 2) - p.quantidade;
        if (sugestaoCompra < 0) sugestaoCompra = p.estoqueMinimo; // fallback de sanidade
      }

      // Salva analise na memoria da AI
      analisesIndividuais[p.id] = {
        diasRestantes,
        statusRisco,
        classeBadge,
        sugestaoCompra
      };
    });

    return {
      insightsGlobais: insights,
      analises: analisesIndividuais
    };
  }
};
