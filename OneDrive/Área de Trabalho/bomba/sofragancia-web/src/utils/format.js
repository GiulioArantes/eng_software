export function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatThousands(value) {
  return `R$ ${Math.round(value / 1000)}k`;
}

export function formatCompact(value) {
  return (value / 1000).toFixed(1);
}
