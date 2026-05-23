import { useState } from 'react';
import { ALERTAS_ATIVOS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const ALERT_CONFIG = [
  { label: '🏭 Estoque Crítico', desc: 'Alertar quando estoque ficar abaixo do limite', value: 50, unit: 'un.' },
  { label: '❌ Taxa de Cancelamento', desc: 'Alertar quando cancelamentos superarem % do faturamento', value: 5, unit: '%' },
  { label: '🎯 Cobertura de Cota', desc: 'Alertar quando vendedor estiver abaixo da meta', value: 40, unit: '%' },
];

export default function Alertas() {
  const { showToast } = useApp();
  const [tab, setTab] = useState('config');

  return (
    <div className="page-content">
      <div className="btn-tabs" style={{ marginBottom: 20 }}>
        <button
          type="button"
          className={`btn-tab ${tab === 'config' ? 'active' : ''}`}
          onClick={() => setTab('config')}
        >
          ⚙️ Configurar
        </button>
        <button
          type="button"
          className={`btn-tab ${tab === 'ativos' ? 'active' : ''}`}
          onClick={() => setTab('ativos')}
        >
          🚨 Ativos
        </button>
        <button
          type="button"
          className={`btn-tab ${tab === 'relatorio' ? 'active' : ''}`}
          onClick={() => setTab('relatorio')}
        >
          📊 Relatório Mensal
        </button>
      </div>

      {tab === 'config' && (
        <div className="table-card">
          <div className="chart-title">🔔 Configuração de Alertas</div>
          <div className="alert-config-list" style={{ marginTop: 16 }}>
            {ALERT_CONFIG.map((a) => (
              <div className="alert-row" key={a.label}>
                <div>
                  <div className="alert-label">{a.label}</div>
                  <div className="alert-desc">{a.desc}</div>
                </div>
                <div className="alert-threshold">
                  <span style={{ fontSize: 12, color: '#888' }}>≤</span>
                  <input type="number" defaultValue={a.value} min={1} />
                  <span style={{ fontSize: 12, color: '#888' }}>{a.unit}</span>
                </div>
                <div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <div className="toggle-slider" />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'ativos' && (
        <div className="table-card">
          <div className="table-header">
            <div>
              <div className="chart-title">🚨 Alertas Disparados Agora</div>
              <div className="chart-subtitle">Indicadores acima dos limites</div>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => showToast('✅ Todos os alertas marcados como vistos')}
            >
              ✅ Marcar todos como vistos
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Detalhe</th>
                <th className="text-right">Valor Atual</th>
                <th className="text-right">Limite</th>
                <th className="text-center">Disparado em</th>
                <th className="text-center">Canal</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {ALERTAS_ATIVOS.map((a, i) => (
                <tr key={i} style={a.status === 'firing' ? { background: '#fff5f5' } : undefined}>
                  <td className="fw-bold">{a.indicador}</td>
                  <td>{a.detalhe}</td>
                  <td className="text-right fw-bold">{a.valor}</td>
                  <td className="text-right">{a.limite}</td>
                  <td className="text-center">{a.quando}</td>
                  <td className="text-center">{a.canal}</td>
                  <td className="text-center">
                    <span className={`active-alert-badge ${a.status}`}>{a.statusLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'relatorio' && (
        <div className="table-card report-section">
          <div className="chart-title">📊 Relatório Mensal Automático</div>
          <div className="chart-subtitle" style={{ marginBottom: 16 }}>
            Configure o envio no fechamento de cada mês
          </div>
          <div className="schedule-grid">
            <div className="schedule-option selected">
              <div className="sched-icon">📅</div>
              <div className="sched-title">Último dia útil do mês</div>
              <div className="sched-desc">Enviado automaticamente no fechamento</div>
            </div>
            <div className="schedule-option">
              <div className="sched-icon">🌅</div>
              <div className="sched-title">Dia 1 do mês seguinte</div>
              <div className="sched-desc">Dados consolidados do mês anterior</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-success"
            style={{ marginTop: 20 }}
            onClick={() => showToast('📤 Relatório de teste enviado (simulado)')}
          >
            📤 Enviar Teste
          </button>
        </div>
      )}
    </div>
  );
}
