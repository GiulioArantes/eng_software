import KpiCard from '../components/ui/KpiCard';
import { useApp } from '../context/AppContext';

export default function EntradaPedidos() {
  const { kpis } = useApp();

  return (
    <div className="page-content">
      <div className="kpi-grid">
        <KpiCard color="blue" label="Pedidos do Mês" icon="📝" value={String(kpis.pedidos)} />
        <KpiCard color="orange" label="Pendentes" icon="⏳" value={String(kpis.pendentes)} />
        <KpiCard color="red" label="Cancelados" icon="❌" value={String(kpis.cancelados)} />
        <KpiCard color="green" label="Taxa Conversão" icon="✅" value="94,2%" />
      </div>

      <div className="table-card">
        <div className="table-header">
          <div>
            <div className="chart-title">📝 Resumo de Pedidos</div>
            <div className="chart-subtitle">
              Entrada e acompanhamento — dados mockados até integração com API
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Cliente</th>
              <th>Vendedor</th>
              <th className="text-right">Valor</th>
              <th className="text-center">Status</th>
              <th className="text-center">Data</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#10234</td>
              <td>FARCURA</td>
              <td>BENJAMIN FRANKLIN</td>
              <td className="text-right">R$ 4.250,00</td>
              <td className="text-center">
                <span className="status-badge success">Faturado</span>
              </td>
              <td className="text-center">28/03/2026</td>
            </tr>
            <tr>
              <td>#10235</td>
              <td>PERFUMARIA LUXO</td>
              <td>GIULIANO GEMMA</td>
              <td className="text-right">R$ 6.800,00</td>
              <td className="text-center">
                <span className="status-badge warning">Pendente</span>
              </td>
              <td className="text-center">29/03/2026</td>
            </tr>
            <tr>
              <td>#10236</td>
              <td>DROGARIA SAÚDE</td>
              <td>ADAM SMITH</td>
              <td className="text-right">R$ 2.100,00</td>
              <td className="text-center">
                <span className="status-badge danger">Cancelado</span>
              </td>
              <td className="text-center">27/03/2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
