import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { BASE_DATA, MIX_LINHAS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function Estoque() {
  const { canal } = useApp();
  const giroRef = useRef(null);
  const mixRef = useRef(null);
  const chartsRef = useRef([]);

  useEffect(() => {
    const d = BASE_DATA[canal] ?? BASE_DATA.todos;
    chartsRef.current.forEach((c) => c.destroy());
    chartsRef.current = [];

    if (giroRef.current) {
      chartsRef.current.push(
        new Chart(giroRef.current, {
          type: 'bar',
          data: {
            labels: MIX_LINHAS,
            datasets: [
              {
                label: 'Saída',
                data: d.giro,
                backgroundColor: '#3498db',
                borderRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } },
          },
        }),
      );
    }

    if (mixRef.current) {
      chartsRef.current.push(
        new Chart(mixRef.current, {
          type: 'doughnut',
          data: {
            labels: MIX_LINHAS,
            datasets: [
              {
                data: d.mixFat,
                backgroundColor: ['#3498db', '#2ecc71', '#e6a817', '#9b59b6', '#e74c3c'],
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
          },
        }),
      );
    }

    return () => chartsRef.current.forEach((c) => c.destroy());
  }, [canal]);

  const d = BASE_DATA[canal] ?? BASE_DATA.todos;

  return (
    <div className="page-content">
      <div className="grid-3">
        <div className="chart-card">
          <div className="chart-title">Saída do Estoque</div>
          <div className="chart-subtitle">Unidades vendidas no período</div>
          <div style={{ position: 'relative', height: 200, marginTop: 10 }}>
            <canvas ref={giroRef} />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-title">💰 Mix por Faturamento</div>
          <div className="chart-subtitle">R$ faturado por linha</div>
          <div style={{ position: 'relative', height: 200, marginTop: 10 }}>
            <canvas ref={mixRef} />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-title">🔄 Fluxo Semanal</div>
          <div className="chart-subtitle">Entradas vs Saídas</div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 12,
              height: 160,
              marginTop: 20,
              padding: '0 10px',
            }}
          >
            {d.fluxoEnt.map((ent, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 120 }}>
                  <div
                    style={{
                      flex: 1,
                      height: `${(ent / 900) * 100}%`,
                      background: '#2ecc71',
                      borderRadius: '4px 4px 0 0',
                      minHeight: 4,
                    }}
                    title={`Ent: ${ent}`}
                  />
                  <div
                    style={{
                      flex: 1,
                      height: `${(d.fluxoSai[i] / 900) * 100}%`,
                      background: '#e74c3c',
                      borderRadius: '4px 4px 0 0',
                      minHeight: 4,
                    }}
                    title={`Sai: ${d.fluxoSai[i]}`}
                  />
                </div>
                <div style={{ fontSize: 10, color: '#888', marginTop: 6 }}>Sem {i + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
