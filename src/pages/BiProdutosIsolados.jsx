import { PRODUTOS_DATA } from '../data/mockData';

export default function BiProdutosIsolados() {
  const isolados = PRODUTOS_DATA.filter((p) => p.vendido === '0' || p.estoque <= 10);

  return (
    <div className="page-content">
      <div className="table-card">
        <div className="chart-title">🔗 Produtos Isolados no Mix</div>
        <div className="chart-subtitle">
          Itens com baixa ou nenhuma venda no período — risco de encalhe
        </div>
        <table style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>Cód</th>
              <th>Produto</th>
              <th className="text-center">Qtd Vendida</th>
              <th className="text-center">Estoque</th>
              <th className="text-center">Recomendação</th>
            </tr>
          </thead>
          <tbody>
            {isolados.map((p) => (
              <tr key={p.cod} style={{ background: '#fff5f5' }}>
                <td>{p.cod}</td>
                <td className="text-red fw-bold">{p.nome}</td>
                <td className="text-center">{p.vendido}</td>
                <td className="text-center">{p.estoque}</td>
                <td className="text-center">⚠️ Ação urgente</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
