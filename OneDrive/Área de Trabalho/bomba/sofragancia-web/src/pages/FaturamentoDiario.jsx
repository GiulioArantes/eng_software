import { useState } from 'react';
import KpiCard from '../components/ui/KpiCard';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';

export default function FaturamentoDiario() {
  const { kpis, filterLabel } = useApp();
  const [tab, setTab] = useState('diario');

  return (
    <div className="page-content">
      <div className="kpi-grid">
        <KpiCard color="blue" label="Faturamento Bruto" icon="💲" value={formatCurrency(kpis.fatBruto)} />
        <KpiCard color="green" label="Faturamento Líquido" icon="💰" value={formatCurrency(kpis.fatLiq)} />
        <KpiCard color="orange" label="Descontos" icon="🏷️" value={formatCurrency(kpis.descTotal)} />
        <KpiCard color="purple" label="Ticket Médio" icon="🧾" value={formatCurrency(kpis.ticket)} />
      </div>

      <div className="table-card">
        <div className="table-header">
          <div>
            <div className="chart-title">📅 Faturamento — {filterLabel}</div>
            <div className="chart-subtitle">Visão diária e por categoria</div>
          </div>
          <div className="btn-tabs">
            <button
              type="button"
              className={`btn-tab ${tab === 'diario' ? 'active' : ''}`}
              onClick={() => setTab('diario')}
            >
              Diário
            </button>
            <button
              type="button"
              className={`btn-tab ${tab === 'categoria' ? 'active' : ''}`}
              onClick={() => setTab('categoria')}
            >
              Por Categoria
            </button>
          </div>
        </div>
        {tab === 'diario' ? (
          <table>
            <thead>
              <tr>
                <th>Dia</th>
                <th className="text-right">Bruto</th>
                <th className="text-right">Líquido</th>
                <th className="text-right">Desconto</th>
              </tr>
            </thead>
            <tbody>
              {kpis.fatDiario.map((bruto, i) => (
                <tr key={i}>
                  <td>Dia {String(i + 1).padStart(2, '0')}</td>
                  <td className="text-right">{formatCurrency(bruto)}</td>
                  <td className="text-right">{formatCurrency(kpis.fatLiqDiario[i])}</td>
                  <td className="text-right">{formatCurrency(bruto - kpis.fatLiqDiario[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Categoria</th>
                <th className="text-right">Faturamento</th>
                <th className="text-center">% Mix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Perfumes Masculinos</td>
                <td className="text-right">R$ 98.500,00</td>
                <td className="text-center">34,5%</td>
              </tr>
              <tr>
                <td>Perfumes Femininos</td>
                <td className="text-right">R$ 72.300,00</td>
                <td className="text-center">25,3%</td>
              </tr>
              <tr>
                <td>Linha Premium</td>
                <td className="text-right">R$ 65.800,00</td>
                <td className="text-center">23,0%</td>
              </tr>
              <tr>
                <td>Promocionais</td>
                <td className="text-right">R$ 48.830,00</td>
                <td className="text-center">17,1%</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
