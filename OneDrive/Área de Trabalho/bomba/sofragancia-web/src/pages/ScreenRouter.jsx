import Alertas from './Alertas';
import BiMargemCanal from './BiMargemCanal';
import BiParetoClientes from './BiParetoClientes';
import BiProdutosIsolados from './BiProdutosIsolados';
import BiRiscoClientes from './BiRiscoClientes';
import Cliente from './Cliente';
import Cotas from './Cotas';
import Dashboard from './Dashboard';
import EntradaPedidos from './EntradaPedidos';
import Estoque from './Estoque';
import FaturamentoDiario from './FaturamentoDiario';
import Produto from './Produto';
import RankingQtd from './RankingQtd';
import VariacaoPrecos from './VariacaoPrecos';
import Vendedor from './Vendedor';
import { useApp } from '../context/AppContext';

const SCREENS = {
  dashboard: Dashboard,
  cotas: Cotas,
  estoque: Estoque,
  'entrada-pedidos': EntradaPedidos,
  'faturamento-diario': FaturamentoDiario,
  vendedor: Vendedor,
  produto: Produto,
  cliente: Cliente,
  'bi-risco-clientes': BiRiscoClientes,
  'bi-margem-canal': BiMargemCanal,
  'bi-produtos-isolados': BiProdutosIsolados,
  'bi-pareto-clientes': BiParetoClientes,
  'variacao-precos': VariacaoPrecos,
  'ranking-qtd': RankingQtd,
  alertas: Alertas,
};

export default function ScreenRouter() {
  const { currentScreen } = useApp();
  const Screen = SCREENS[currentScreen] || Dashboard;

  return (
    <div className="screen-container active">
      <Screen />
    </div>
  );
}
