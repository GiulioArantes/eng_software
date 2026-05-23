export const CANAL_MULT = { todos: 1, Farmácia: 0.55, Perfumaria: 0.45 };

export const BASE_DATA = {
  todos: {
    fatDiario: [12400, 20100, 22500, 11500, 13400, 17200, 18900, 14200, 21000, 22500, 20000],
    fatLiqDiario: [10900, 17700, 19800, 10100, 11800, 15100, 16600, 12500, 18500, 19800, 17600],
    vendedoresFat: [34500, 33800, 32000, 31000, 28900, 27100, 26000, 20500, 18000, 12000],
    mixFat: [78750, 51000, 49500, 39000, 32550],
    mixQtd: [1050, 900, 850, 780, 620],
    giro: [1450, 1200, 980, 840, 710],
    fluxoEnt: [400, 750, 500, 900],
    fluxoSai: [550, 600, 800, 750],
    pedidos: [4, 6, 8, 5, 7, 9, 11, 8, 10, 12, 7],
    cancelMes: [3, 5, 4, 6, 7, 8],
  },
  Farmácia: {
    fatDiario: [6820, 11055, 12375, 6325, 7370, 9460, 10395, 7810, 11550, 12375, 11000],
    fatLiqDiario: [5995, 9735, 10890, 5555, 6490, 8305, 9130, 6875, 10175, 10890, 9680],
    vendedoresFat: [18975, 18590, 17600, 17050, 15895, 14905, 14300, 11275, 9900, 6600],
    mixFat: [43312, 28050, 27225, 21450, 17902],
    mixQtd: [577, 495, 467, 429, 341],
    giro: [797, 660, 539, 462, 390],
    fluxoEnt: [220, 412, 275, 495],
    fluxoSai: [302, 330, 440, 412],
    pedidos: [2, 3, 4, 2, 4, 5, 6, 4, 5, 6, 3],
    cancelMes: [1, 2, 2, 3, 4, 5],
  },
  Perfumaria: {
    fatDiario: [5580, 9045, 10125, 5175, 6030, 7740, 8505, 6390, 9450, 10125, 9000],
    fatLiqDiario: [4905, 7965, 8910, 4545, 5310, 6795, 7470, 5625, 8325, 8910, 7920],
    vendedoresFat: [15525, 15210, 14400, 13950, 13005, 12195, 11700, 9225, 8100, 5400],
    mixFat: [35437, 22950, 22275, 17550, 14648],
    mixQtd: [472, 405, 382, 351, 279],
    giro: [652, 540, 441, 378, 319],
    fluxoEnt: [180, 337, 225, 405],
    fluxoSai: [247, 270, 360, 337],
    pedidos: [2, 3, 4, 3, 3, 4, 5, 4, 5, 6, 4],
    cancelMes: [2, 3, 2, 3, 3, 3],
  },
};

export const VENDEDORES = [
  'BENJAMIN FRANKLIN',
  'INACIO DE LOYOLA',
  'GIULIANO GEMMA',
  'EDWARD NORTON',
  'ADAM SMITH',
  'DONALD TRUMP',
  'HAROLD FLINT',
  'FRANCIS BACON',
  'JEAN MICHEL JARRE',
  'CINDY CRAWFORD',
];

export const COTAS_DATA = [
  { pos: '🥇', cod: 510, nome: 'BENJAMIN FRANKLIN', vendido: 3450, pct: 101.7, barW: 100, barColor: '#2ecc71', txtCls: 'text-green', fat: 'R$ 34.500', status: '🟢 Acima', badgeCls: 'success' },
  { pos: '🥈', cod: 580, nome: 'INACIO DE LOYOLA', vendido: 3380, pct: 99.6, barW: 99, barColor: '#2ecc71', txtCls: 'text-green', fat: 'R$ 33.800', status: '🟢 Meta', badgeCls: 'success' },
  { pos: '🥉', cod: 560, nome: 'GIULIANO GEMMA', vendido: 3200, pct: 94.3, barW: 94, barColor: '#2ecc71', txtCls: 'text-green', fat: 'R$ 32.000', status: '🟢 Meta', badgeCls: 'success' },
  { pos: 4, cod: 540, nome: 'EDWARD NORTON', vendido: 3100, pct: 91.4, barW: 91, barColor: '#2ecc71', txtCls: 'text-green', fat: 'R$ 31.000', status: '🟢 Meta', badgeCls: 'success' },
  { pos: 5, cod: 500, nome: 'ADAM SMITH', vendido: 2890, pct: 85.2, barW: 85, barColor: '#e6a817', txtCls: 'text-gold', fat: 'R$ 28.900', status: '🟡 Alerta', badgeCls: 'warning' },
  { pos: 6, cod: 530, nome: 'DONALD TRUMP', vendido: 2710, pct: 79.9, barW: 80, barColor: '#e6a817', txtCls: 'text-gold', fat: 'R$ 27.100', status: '🟡 Alerta', badgeCls: 'warning' },
  { pos: 7, cod: 550, nome: 'HAROLD FLINT', vendido: 2600, pct: 76.7, barW: 77, barColor: '#e6a817', txtCls: 'text-gold', fat: 'R$ 26.000', status: '🟡 Alerta', badgeCls: 'warning' },
  { pos: 8, cod: 570, nome: 'FRANCIS BACON', vendido: 2050, pct: 60.4, barW: 60, barColor: '#e67e22', txtCls: 'text-orange', fat: 'R$ 20.500', status: '⚠️ Risco', badgeCls: 'warning' },
  { pos: 9, cod: 590, nome: 'JEAN MICHEL JARRE', vendido: 1800, pct: 53.1, barW: 53, barColor: '#e74c3c', txtCls: 'text-red', fat: 'R$ 18.000', status: '🔴 Crítico', badgeCls: 'danger' },
  { pos: 10, cod: 520, nome: 'CINDY CRAWFORD', vendido: 1200, pct: 35.4, barW: 35, barColor: '#e74c3c', txtCls: 'text-red', fat: 'R$ 12.000', status: '🔴 Crítico', badgeCls: 'danger' },
];

export const PRODUTOS_DATA = [
  { cod: 150, nome: 'Perfume SOFRENCIA 100ml masc.', preco: 'R$ 75,00', vendido: '1.050', fat: 'R$ 78.750,00', estoque: 1650, alerta: '✅', rowStyle: '', nomeCls: '' },
  { cod: 110, nome: 'Perfume SOHODOR 100ml masc.', preco: 'R$ 55,00', vendido: '900', fat: 'R$ 49.500,00', estoque: 1210, alerta: '✅', rowStyle: '', nomeCls: '' },
  { cod: 120, nome: 'Perfume SOLAVANDO 100ml masc.', preco: 'R$ 60,00', vendido: '850', fat: 'R$ 51.000,00', estoque: 1320, alerta: '✅', rowStyle: '', nomeCls: '' },
  { cod: 100, nome: 'Perfume SOXERO 100ml masc.', preco: 'R$ 50,00', vendido: '780', fat: 'R$ 39.000,00', estoque: 1100, alerta: '✅', rowStyle: '', nomeCls: '' },
  { cod: 105, nome: 'Perfume SOXERO 100ml fem.', preco: 'R$ 52,50', vendido: '620', fat: 'R$ 32.550,00', estoque: 1155, alerta: '✅', rowStyle: '', nomeCls: '' },
  { cod: 140, nome: 'Perfume SONOAR 100ml masc.', preco: 'R$ 70,00', vendido: '10', fat: 'R$ 700,00', estoque: 10, alerta: '⚠️🔴', rowStyle: 'background:#fff5f5', nomeCls: 'text-red fw-bold' },
  { cod: 115, nome: 'Perfume SOHODOR 100ml fem.', preco: 'R$ 57,50', vendido: '0', fat: 'R$ 0,00', estoque: 0, alerta: '⚠️🔴', rowStyle: 'background:#fff5f5', nomeCls: 'text-red fw-bold' },
  { cod: 245, nome: 'Perfume SONOAR 50ml fem.', preco: 'R$ 122,50', vendido: '0', fat: 'R$ 0,00', estoque: 0, alerta: '⚠️🔴', rowStyle: 'background:#fff5f5', nomeCls: 'text-red fw-bold' },
];

export const CLIENTES_DATA = [
  { cod: 110, tipo: 'Farmácia', badgeCls: 'info', nome: 'FARCURA', ped: 12, fat: 'R$ 18.500,00', desc: 'R$ 925,00', pctDesc: '5,0%', ultima: '28/03/2026' },
  { cod: 120, tipo: 'Farmácia', badgeCls: 'info', nome: 'FARMÁCIA CENTRAL', ped: 9, fat: 'R$ 14.200,00', desc: 'R$ 568,00', pctDesc: '4,0%', ultima: '27/03/2026' },
  { cod: 210, tipo: 'Perfumaria', badgeCls: 'purple', nome: 'PERFUMARIA LUXO', ped: 15, fat: 'R$ 22.800,00', desc: 'R$ 1.140,00', pctDesc: '5,0%', ultima: '29/03/2026' },
  { cod: 130, tipo: 'Farmácia', badgeCls: 'info', nome: 'DROGARIA SAÚDE', ped: 7, fat: 'R$ 9.800,00', desc: 'R$ 294,00', pctDesc: '3,0%', ultima: '25/03/2026' },
  { cod: 220, tipo: 'Perfumaria', badgeCls: 'purple', nome: 'BELEZA PURA', ped: 11, fat: 'R$ 16.400,00', desc: 'R$ 820,00', pctDesc: '5,0%', ultima: '26/03/2026' },
  { cod: 140, tipo: 'Farmácia', badgeCls: 'info', nome: 'PERLIXA', ped: 0, fat: 'R$ 0,00', desc: 'R$ 0,00', pctDesc: '—', ultima: '50 dias', inativo: true },
];

export const VENDEDORES_RANKING = [
  { icon: '🥇', nome: 'BENJAMIN FRANKLIN', valor: 'R$ 34.500,00', pct: 101.7, cardClass: 'good', dotClass: 'green' },
  { icon: '🥈', nome: 'INACIO DE LOYOLA', valor: 'R$ 33.800,00', pct: 99.6, cardClass: 'good', dotClass: 'green' },
  { icon: '🥉', nome: 'GIULIANO GEMMA', valor: 'R$ 32.000,00', pct: 94, cardClass: 'good', dotClass: 'green' },
  { icon: '#4', nome: 'EDWARD NORTON', valor: 'R$ 31.000,00', pct: 91, cardClass: 'good', dotClass: 'green' },
  { icon: '#5', nome: 'ADAM SMITH', valor: 'R$ 28.900,00', pct: 85, cardClass: '', dotClass: 'yellow' },
  { icon: '#6', nome: 'DONALD TRUMP', valor: 'R$ 27.100,00', pct: 80, cardClass: '', dotClass: 'yellow' },
  { icon: '#7', nome: 'HAROLD FLINT', valor: 'R$ 26.000,00', pct: 77, cardClass: '', dotClass: 'yellow' },
  { icon: '#8', nome: 'FRANCIS BACON', valor: 'R$ 20.500,00', pct: 60, cardClass: '', dotClass: 'yellow' },
  { icon: '#9', nome: 'JEAN MICHEL JARRE', valor: 'R$ 18.000,00', pct: 53, cardClass: 'bad', dotClass: 'red' },
  { icon: '#10', nome: 'CINDY CRAWFORD', valor: 'R$ 12.000,00', pct: 35, cardClass: 'bad', dotClass: 'red' },
];

export const VENDEDORES_BARS = [
  { nome: 'BENJAMIN FRANKLIN', pct: 101.7, width: 100, barClass: 'bar-green', valueClass: 'text-green', valor: 'R$ 34.500' },
  { nome: 'INACIO DE LOYOLA', pct: 99.6, width: 98, barClass: 'bar-green', valueClass: 'text-green', valor: 'R$ 33.800' },
  { nome: 'GIULIANO GEMMA', pct: 94.3, width: 94, barClass: 'bar-green', valueClass: 'text-green', valor: 'R$ 32.000' },
  { nome: 'EDWARD NORTON', pct: 91.4, width: 91, barClass: 'bar-green', valueClass: 'text-green', valor: 'R$ 31.000' },
  { nome: 'ADAM SMITH', pct: 85.2, width: 85, barClass: 'bar-gold', valueClass: 'text-orange', valor: 'R$ 28.900' },
  { nome: 'DONALD TRUMP', pct: 79.9, width: 80, barClass: 'bar-gold', valueClass: 'text-orange', valor: 'R$ 27.100' },
  { nome: 'HAROLD FLINT', pct: 76.7, width: 77, barClass: 'bar-orange', valueClass: 'text-orange', valor: 'R$ 26.000' },
  { nome: 'FRANCIS BACON', pct: 60.4, width: 60, barClass: 'bar-orange', valueClass: 'text-orange', valor: 'R$ 20.500' },
  { nome: 'JEAN MICHEL JARRE', pct: 53.1, width: 53, barClass: 'bar-red', valueClass: 'text-red', valor: 'R$ 18.000' },
  { nome: 'CINDY CRAWFORD', pct: 35.4, width: 35, barClass: 'bar-red', valueClass: 'text-red', valor: 'R$ 12.000' },
];

export const MIX_LINHAS = ['SOFRENCIA', 'SOHODOR', 'SOLAVANDO', 'SOXERO', 'SONOAR'];

export const VARIACAO_PRECOS = [
  { cod: 150, produto: 'Perfume SOFRENCIA 100ml masc.', precoAnt: 'R$ 72,00', precoAtual: 'R$ 75,00', variacao: '+4,2%', ipca: '+3,1%', status: '🟡 Acompanhar' },
  { cod: 140, produto: 'Perfume SONOAR 100ml masc.', precoAnt: 'R$ 70,00', precoAtual: 'R$ 70,00', variacao: '0%', ipca: '+3,1%', status: '🔴 Defasado' },
  { cod: 110, produto: 'Perfume SOHODOR 100ml masc.', precoAnt: 'R$ 53,00', precoAtual: 'R$ 55,00', variacao: '+3,8%', ipca: '+3,1%', status: '🟢 OK' },
];

export const RANKING_QTD = [
  { pos: 1, cod: 150, produto: 'Perfume SOFRENCIA 100ml masc.', qtd: 1050, fat: 'R$ 78.750,00', share: '32,4%' },
  { pos: 2, cod: 110, produto: 'Perfume SOHODOR 100ml masc.', qtd: 900, fat: 'R$ 49.500,00', share: '20,4%' },
  { pos: 3, cod: 120, produto: 'Perfume SOLAVANDO 100ml masc.', qtd: 850, fat: 'R$ 51.000,00', share: '21,0%' },
  { pos: 4, cod: 100, produto: 'Perfume SOXERO 100ml masc.', qtd: 780, fat: 'R$ 39.000,00', share: '16,1%' },
  { pos: 5, cod: 105, produto: 'Perfume SOXERO 100ml fem.', qtd: 620, fat: 'R$ 32.550,00', share: '13,4%' },
];

export const ALERTAS_ATIVOS = [
  { indicador: '🏭 Estoque Crítico', detalhe: 'SONOAR 100ml masc. — Cód 140', valor: '10 un.', limite: '≤ 50 un.', quando: '02/05 08:00', canal: '📧 💬', status: 'firing', statusLabel: '🔴 Disparado' },
  { indicador: '❌ Taxa Cancelamento', detalhe: 'Março/2026 — 6,2% do faturamento', valor: '6,2%', limite: '≥ 5%', quando: '01/05 18:00', canal: '📧', status: 'firing', statusLabel: '🔴 Disparado' },
  { indicador: '🎯 Cobertura de Cota', detalhe: 'CINDY CRAWFORD — 35,4% da meta', valor: '35,4%', limite: '≤ 40%', quando: '15/03 08:00', canal: '📧 💬', status: 'warning', statusLabel: '⚠️ Em Análise' },
  { indicador: '🔄 Cliente Inativo', detalhe: 'PERLIXA — 50 dias sem comprar', valor: '50 dias', limite: '≥ 20 dias', quando: '20/04 08:00', canal: '💬', status: 'ok', statusLabel: '✅ Visto' },
];

export function getCotasByCanal(canal) {
  const mult = CANAL_MULT[canal] ?? 1;
  return COTAS_DATA.map((r) => ({
    ...r,
    vendido: Math.round(r.vendido * mult),
    fat: `R$ ${Math.round(parseInt(r.fat.replace(/\D/g, ''), 10) * mult).toLocaleString('pt-BR')}`,
    pct: parseFloat((r.pct * (canal === 'todos' ? 1 : 0.97)).toFixed(1)),
    barW: Math.min(100, Math.round(r.barW * (canal === 'todos' ? 1 : 0.95))),
  }));
}

export function getClientesByCanal(canal) {
  if (canal === 'todos') return CLIENTES_DATA;
  return CLIENTES_DATA.filter((c) => c.tipo === canal);
}

export function computeDashboardKpis(canal) {
  const d = BASE_DATA[canal] ?? BASE_DATA.todos;
  const fatBruto = d.fatDiario.reduce((s, v) => s + v, 0);
  const fatLiq = d.fatLiqDiario.reduce((s, v) => s + v, 0);
  const descTotal = fatBruto - fatLiq;
  const pedidos = d.pedidos.reduce((s, v) => s + v, 0);
  const cancelados = d.cancelMes.reduce((s, v) => s + v, 0);
  const projecao = Math.round(fatBruto * 1.75);
  const ticket = Math.round(fatLiq / Math.max(pedidos, 1));

  return {
    fatBruto,
    fatLiq,
    descTotal,
    projecao,
    pedidos,
    cancelados,
    pendentes: 14,
    notas: 48,
    ticket,
    fatDiario: d.fatDiario,
    fatLiqDiario: d.fatLiqDiario,
    vendedoresFat: d.vendedoresFat,
  };
}
