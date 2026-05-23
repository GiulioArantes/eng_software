import { VARIACAO_PRECOS } from '../data/mockData';

export default function VariacaoPrecos() {
  return (
    <div className="page-content">
      <div className="table-card">
        <div className="chart-title">💹 Variação de Preços</div>
        <div className="chart-subtitle">Comparativo com IPCA e preço anterior</div>
        <table style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>Cód</th>
              <th>Produto</th>
              <th className="text-right">Preço Anterior</th>
              <th className="text-right">Preço Atual</th>
              <th className="text-center">Variação</th>
              <th className="text-center">IPCA</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {VARIACAO_PRECOS.map((row) => (
              <tr key={row.cod}>
                <td>{row.cod}</td>
                <td>{row.produto}</td>
                <td className="text-right">{row.precoAnt}</td>
                <td className="text-right">{row.precoAtual}</td>
                <td className="text-center">{row.variacao}</td>
                <td className="text-center">{row.ipca}</td>
                <td className="text-center">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
