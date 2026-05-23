import KpiCard from '../components/ui/KpiCard';
import { BASE_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatThousands } from '../utils/format';

export default function BiMargemCanal() {
  const { canal } = useApp();
  const totalFarm = BASE_DATA.Farmácia.fatDiario.reduce((s, v) => s + v, 0);
  const totalPerf = BASE_DATA.Perfumaria.fatDiario.reduce((s, v) => s + v, 0);
  const useFarm = canal === 'Farmácia' || canal === 'todos';
  const usePerf = canal === 'Perfumaria' || canal === 'todos';

  return (
    <div className="page-content">
      <div className="kpi-grid-3">
        <KpiCard
          color="blue"
          label="Farmácias"
          icon="🏥"
          value={useFarm ? formatThousands(totalFarm) : 'R$ 0'}
        />
        <KpiCard
          color="purple"
          label="Perfumarias"
          icon="💎"
          value={usePerf ? formatThousands(totalPerf) : 'R$ 0'}
        />
        <KpiCard
          color="green"
          label="Melhor Margem"
          icon="📈"
          value={canal === 'Perfumaria' ? 'Perfumarias' : 'Farmácias'}
        />
      </div>

      <div className="table-card">
        <div className="chart-title">📈 Comparativo de Margem por Canal</div>
        <table style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>Canal</th>
              <th className="text-right">Faturamento</th>
              <th className="text-center">Margem Est.</th>
              <th className="text-center">Participação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>🏥 Farmácias</td>
              <td className="text-right">{formatThousands(totalFarm)}</td>
              <td className="text-center">18,2%</td>
              <td className="text-center">55%</td>
            </tr>
            <tr>
              <td>💎 Perfumarias</td>
              <td className="text-right">{formatThousands(totalPerf)}</td>
              <td className="text-center">22,5%</td>
              <td className="text-center">45%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
