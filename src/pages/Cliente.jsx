import { useApp } from '../context/AppContext';

export default function Cliente() {
  const { clientes } = useApp();

  return (
    <div className="page-content">
      <div className="table-card">
        <div className="table-header">
          <div>
            <div className="chart-title">👥 Análise por Cliente</div>
            <div className="chart-subtitle">Pedidos, faturamento e descontos</div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Cód</th>
              <th>Tipo</th>
              <th>Cliente</th>
              <th className="text-center">Pedidos</th>
              <th className="text-right">Faturamento</th>
              <th className="text-right">Descontos</th>
              <th className="text-center">% Desc.</th>
              <th className="text-center">Última Compra</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.cod} style={c.inativo ? { background: '#fff5f5' } : undefined}>
                <td>{c.cod}</td>
                <td>
                  <span className={`status-badge ${c.badgeCls}`}>{c.tipo}</span>
                </td>
                <td className={`fw-bold ${c.inativo ? 'text-red' : ''}`}>{c.nome}</td>
                <td className="text-center">{c.ped}</td>
                <td className="text-right">{c.fat}</td>
                <td className="text-right">{c.desc}</td>
                <td className="text-center">{c.pctDesc}</td>
                <td className="text-center">{c.ultima}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
