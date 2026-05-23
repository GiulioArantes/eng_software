import { RANKING_QTD } from '../data/mockData';

export default function RankingQtd() {
  return (
    <div className="page-content">
      <div className="table-card">
        <div className="chart-title">🏆 Ranking por Quantidade</div>
        <div className="chart-subtitle">Produtos mais vendidos no período</div>
        <table style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>#</th>
              <th>Cód</th>
              <th>Produto</th>
              <th className="text-center">Quantidade</th>
              <th className="text-right">Faturamento</th>
              <th className="text-center">Share</th>
            </tr>
          </thead>
          <tbody>
            {RANKING_QTD.map((row) => (
              <tr key={row.cod}>
                <td>{row.pos}</td>
                <td>{row.cod}</td>
                <td className="fw-bold">{row.produto}</td>
                <td className="text-center">{row.qtd.toLocaleString('pt-BR')}</td>
                <td className="text-right">{row.fat}</td>
                <td className="text-center">{row.share}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
