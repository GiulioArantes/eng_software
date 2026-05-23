import { PRODUTOS_DATA } from '../data/mockData';

export default function Produto() {
  return (
    <div className="page-content">
      <div className="table-card">
        <div className="table-header">
          <div>
            <div className="chart-title">📦 Performance por Produto</div>
            <div className="chart-subtitle">Vendas, faturamento e estoque</div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Cód</th>
              <th>Produto</th>
              <th className="text-right">Preço</th>
              <th className="text-center">Qtd Vendida</th>
              <th className="text-right">Faturamento</th>
              <th className="text-center">Estoque</th>
              <th className="text-center">Alerta</th>
            </tr>
          </thead>
          <tbody>
            {PRODUTOS_DATA.map((p) => (
              <tr key={p.cod} style={p.rowStyle ? { background: '#fff5f5' } : undefined}>
                <td>{p.cod}</td>
                <td className={p.nomeCls}>{p.nome}</td>
                <td className="text-right">{p.preco}</td>
                <td className="text-center">{p.vendido}</td>
                <td className="text-right fw-bold">{p.fat}</td>
                <td className="text-center">{p.estoque}</td>
                <td className="text-center">{p.alerta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
