import { CLIENTES_DATA } from '../data/mockData';

export default function BiParetoClientes() {
  const sorted = [...CLIENTES_DATA].sort((a, b) => {
    const fa = parseFloat(a.fat.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    const fb = parseFloat(b.fat.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    return fb - fa;
  });

  let acum = 0;
  const total = sorted.reduce((s, c) => {
    const v = parseFloat(c.fat.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    return s + v;
  }, 1);

  return (
    <div className="page-content">
      <div className="table-card">
        <div className="chart-title">📐 Pareto de Clientes (80/20)</div>
        <div className="chart-subtitle">Concentração de faturamento por cliente</div>
        <table style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th className="text-right">Faturamento</th>
              <th className="text-center">% Individual</th>
              <th className="text-center">% Acumulado</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => {
              const val = parseFloat(c.fat.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
              const pct = (val / total) * 100;
              acum += pct;
              return (
                <tr key={c.cod}>
                  <td className="fw-bold">{c.nome}</td>
                  <td className="text-right">{c.fat}</td>
                  <td className="text-center">{pct.toFixed(1)}%</td>
                  <td className="text-center">{acum.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
