import { useMemo, useState } from 'react';
import KpiCard from '../components/ui/KpiCard';
import { useApp } from '../context/AppContext';

export default function Cotas() {
  const { cotas } = useApp();
  const [vendedor, setVendedor] = useState('');
  const [status, setStatus] = useState('');

  const filtered = useMemo(() => {
    return cotas.filter((row) => {
      if (vendedor && row.nome !== vendedor) return false;
      if (status && !row.status.includes(status)) return false;
      return true;
    });
  }, [cotas, vendedor, status]);

  return (
    <div className="page-content">
      <div className="kpi-grid-3">
        <KpiCard color="blue" label="Vendedores Ativos" icon="👥" value="10" />
        <KpiCard color="green" label="-" icon="🐱‍👤" value="-" />
        <KpiCard color="orange" label="-" icon="🐱‍👤" value="-" />
      </div>

      <div className="table-card" style={{ padding: '20px 22px', marginBottom: 25 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#1a1a2e',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          Filtros — Vendedor / Produto / Cliente
        </div>
        <div className="table-filters">
          <select
            className="filter-select"
            value={vendedor}
            onChange={(e) => setVendedor(e.target.value)}
          >
            <option value="">Todos os Vendedores</option>
            {cotas.map((c) => (
              <option key={c.cod} value={c.nome}>
                {c.nome}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Todos os Status</option>
            <option value="Acima">🟢 Acima da Meta</option>
            <option value="Meta">🟢 Na Meta</option>
            <option value="Alerta">🟡 Alerta</option>
            <option value="Risco">⚠️ Risco</option>
            <option value="Crítico">🔴 Crítico</option>
          </select>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <div>
            <div className="chart-title">🎯 Cotas vs Realizado — Por Vendedor</div>
            <div className="chart-subtitle">Atingimento individual no período</div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Cód</th>
              <th>Vendedor</th>
              <th className="text-center">Cota (Qtd)</th>
              <th className="text-center">Vendido (Qtd)</th>
              <th>% Atingimento</th>
              <th className="text-right">Faturamento</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.cod}>
                <td>{row.pos}</td>
                <td>{row.cod}</td>
                <td className="fw-bold">{row.nome}</td>
                <td className="text-center">3.400</td>
                <td className="text-center">{row.vendido.toLocaleString('pt-BR')}</td>
                <td>
                  <div className="inline-progress">
                    <div className="bar-container">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${row.barW}%`,
                          background: row.barColor,
                          borderRadius: 4,
                        }}
                      />
                    </div>
                    <span className={`percentage ${row.txtCls}`}>
                      {row.pct.toFixed(1).replace('.', ',')}%
                    </span>
                  </div>
                </td>
                <td className="text-right fw-bold">{row.fat}</td>
                <td className="text-center">
                  <span className={`status-badge ${row.badgeCls}`}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
