import { VENDEDORES_BARS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';

export default function Vendedor() {
  const { kpis, filterLabel } = useApp();

  return (
    <div className="page-content">
      <div className="table-card mb-20">
        <div className="table-header">
          <div>
            <div className="chart-title">👤 Ranking de Faturamento por Vendedor</div>
            <div className="chart-subtitle">% atingimento de meta — {filterLabel}</div>
          </div>
        </div>
        <div className="h-bar-chart">
          {VENDEDORES_BARS.map((v, i) => (
            <div className="h-bar-item" key={v.nome}>
              <div className="h-bar-label">{v.nome}</div>
              <div className="h-bar-container">
                <div className={`h-bar-fill ${v.barClass}`} style={{ width: `${v.width}%` }}>
                  <span className="h-bar-text">{v.pct}%</span>
                </div>
              </div>
              <div className={`h-bar-value ${v.valueClass}`}>
                {formatCurrency(kpis.vendedoresFat[i] ?? 0)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
