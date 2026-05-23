import { formatCompact } from '../../utils/format';

export default function FatBarChart({ fatDiario, fatLiqDiario }) {
  const max = Math.max(...fatDiario, 1);

  return (
    <div className="fat-bar-chart">
      {fatDiario.map((bruto, i) => {
        const liquido = fatLiqDiario[i] ?? 0;
        const estimativa = max * 0.73;
        return (
          <div className="fat-bar-group" key={i}>
            <div className="fat-bar-value">{formatCompact(bruto)}</div>
            <div className="fat-bars">
              <div
                className="fat-bar bruto"
                style={{ height: `${(bruto / max) * 100}%` }}
              />
              <div
                className="fat-bar liquido"
                style={{ height: `${(liquido / max) * 100}%` }}
              />
              <div
                className="fat-bar estimativa"
                style={{ height: `${(estimativa / max) * 100}%` }}
              />
            </div>
            <div className="fat-bar-label">{String(i + 1).padStart(2, '0')}</div>
          </div>
        );
      })}
    </div>
  );
}
