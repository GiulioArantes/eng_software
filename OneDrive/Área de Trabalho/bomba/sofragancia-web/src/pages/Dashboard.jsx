import FatBarChart from '../components/charts/FatBarChart';
import KpiCard from '../components/ui/KpiCard';
import { VENDEDORES_RANKING } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';

export default function Dashboard() {
  const { kpis, filterLabel } = useApp();
  const fatBrutoPct = Math.min(100, Math.round((kpis.fatBruto / 420000) * 100));
  const fatLiqPct = Math.min(100, Math.round((kpis.fatLiq / 390000) * 100));
  const pedidosPct = Math.min(100, Math.round((kpis.pedidos / 175) * 100));

  return (
    <div className="page-content">
      <div className="dashboard-kpi-grid">
        <KpiCard
          color="blue"
          label="Faturamento<br />Bruto"
          icon="💲"
          value={formatCurrency(kpis.fatBruto)}
          progress={fatBrutoPct}
          progressLabel={[`${fatBrutoPct}% do mês`, 'Meta: R$ 420.000']}
        />
        <KpiCard
          color="green"
          label="Faturamento<br />Líquido"
          icon="💰"
          value={formatCurrency(kpis.fatLiq)}
          progress={fatLiqPct}
          progressColor="green"
          progressLabel={[`${fatLiqPct}% do mês`, 'Meta: R$ 390.000']}
        />
        <KpiCard
          color="orange"
          label="Total<br />Descontos"
          icon="🏷️"
          value={formatCurrency(kpis.descTotal)}
          tooltip="5% da receita bruta"
        />
        <KpiCard
          color="purple"
          label="Estimativa de<br />Venda"
          icon="📈"
          value={formatCurrency(kpis.projecao)}
          tooltip="110,7% da meta ✅"
        />
      </div>
      <div className="dashboard-kpi-grid">
        <KpiCard
          color="orange"
          label="Pedidos<br />Faturados"
          icon="📦"
          value={String(kpis.pedidos)}
          progress={pedidosPct}
          progressColor="orange"
          progressLabel={['Hoje: 8', 'Média dia: 6,4']}
        />
        <KpiCard
          color="red"
          label="Pedidos<br />Cancelados"
          icon="❌"
          value={String(kpis.cancelados)}
          change={{ type: 'down', text: '▲ +5 vs ontem' }}
        />
        <KpiCard color="purple" label="Notas Fiscais Emitidas" icon="🧾" value="48" />
        <KpiCard color="blue" label="" icon="🐱‍👤" value="-" />
      </div>

      <div className="chart-card dashboard-chart-card mb-20">
        <div className="dashboard-chart-header">
          <div>
            <div className="chart-title">Faturamento — {filterLabel}</div>
            <div className="chart-subtitle">Bruto vs Líquido • Valores em R$ mil</div>
          </div>
          <div className="chart-tabs">
            <button type="button" className="chart-tab active">
              Mês
            </button>
            <button type="button" className="chart-tab">
              Ano
            </button>
          </div>
        </div>
        <div className="chart-legend">
          <span>
            <i className="legend-dot blue" />
            Bruto
          </span>
          <span>
            <i className="legend-dot green" />
            Líquido
          </span>
          <span>
            <i className="legend-dot purple" />
            Estimativa
          </span>
        </div>
        <FatBarChart fatDiario={kpis.fatDiario} fatLiqDiario={kpis.fatLiqDiario} />
      </div>

      <div className="table-card">
        <div className="chart-title">🏆 Ranking de Vendedores — {filterLabel}</div>
        <div className="chart-subtitle">Desempenho vs cota mensal</div>
        <div className="ranking-card-grid">
          {VENDEDORES_RANKING.map((v) => (
            <div key={v.nome} className={`seller-rank-card ${v.cardClass}`}>
              <div className="rank-icon">{v.icon}</div>
              <div className="seller-name">{v.nome}</div>
              <div className="seller-value">{v.valor}</div>
              <div className="seller-quota">
                {v.pct}% cota<span className={`quota-dot ${v.dotClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
