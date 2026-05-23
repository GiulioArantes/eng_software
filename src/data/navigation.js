export const MENU_SECTIONS = [
  {
    section: 'Principal',
    items: [{ id: 'dashboard', icon: '📊', label: 'Dashboard Geral' }],
  },
  {
    section: 'Controle',
    items: [{ id: 'cotas', icon: '🎯', label: 'Cotas/Estimativas' }],
  },
  {
    section: 'Módulos',
    items: [
      { id: 'estoque', icon: '🏭', label: 'Estoque' },
      { id: 'entrada-pedidos', icon: '📝', label: 'Pedidos' },
      { id: 'faturamento-diario', icon: '📅', label: 'Faturamento' },
    ],
  },
  {
    section: 'Relatórios',
    items: [
      { id: 'vendedor', icon: '👤', label: 'Por Vendedor' },
      { id: 'produto', icon: '📦', label: 'Por Produto' },
      { id: 'cliente', icon: '👥', label: 'Por Cliente' },
    ],
  },
  {
    section: 'Inteligência BI',
    items: [
      { id: 'bi-risco-clientes', icon: '🛡️', label: 'Risco de Clientes' },
      { id: 'bi-margem-canal', icon: '📈', label: 'Margem por Canal' },
      { id: 'bi-produtos-isolados', icon: '🔗', label: 'Produtos Isolados' },
      { id: 'bi-pareto-clientes', icon: '📐', label: 'Pareto de Clientes' },
    ],
  },
  {
    section: 'Produtos & Preços',
    items: [
      { id: 'variacao-precos', icon: '💹', label: 'Variação de Preços' },
      { id: 'ranking-qtd', icon: '🏆', label: 'Ranking por Qtd' },
    ],
  },
  {
    section: 'Alertas & Relatórios',
    items: [{ id: 'alertas', icon: '🔔', label: 'Central de Alertas' }],
  },
];

export const SCREEN_TITLES = {
  dashboard: { title: '📊 Dashboard Geral', bread: 'Início > Dashboard' },
  cotas: { title: '🎯 Cotas / Estimativas', bread: 'Controle > Cotas' },
  estoque: { title: '🏭 Controle de Estoque', bread: 'Módulos > Estoque' },
  'entrada-pedidos': { title: '📝 Pedidos', bread: 'Módulos > Pedidos' },
  'faturamento-diario': { title: '📅 Faturamento', bread: 'Módulos > Faturamento' },
  vendedor: { title: '👤 Por Vendedor', bread: 'Relatórios > Por Vendedor' },
  produto: { title: '📦 Por Produto', bread: 'Relatórios > Por Produto' },
  cliente: { title: '👥 Por Cliente', bread: 'Relatórios > Por Cliente' },
  'bi-risco-clientes': {
    title: '🛡️ BI — Risco de Clientes',
    bread: 'Inteligência BI > Risco',
  },
  'bi-margem-canal': {
    title: '📈 BI — Margem por Canal',
    bread: 'Inteligência BI > Canal',
  },
  'bi-produtos-isolados': {
    title: '🔗 BI — Produtos Isolados',
    bread: 'Inteligência BI > Isolados',
  },
  'bi-pareto-clientes': {
    title: '📐 BI — Pareto de Clientes',
    bread: 'Inteligência BI > Pareto',
  },
  'variacao-precos': {
    title: '💹 Variação de Preços',
    bread: 'Produtos & Preços > Variação',
  },
  'ranking-qtd': {
    title: '🏆 Ranking por Quantidade',
    bread: 'Produtos & Preços > Ranking',
  },
  alertas: {
    title: '🔔 Central de Alertas',
    bread: 'Alertas & Relatórios > Central',
  },
};
