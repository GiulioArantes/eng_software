export default function KpiCard({
  color = 'blue',
  label,
  icon,
  value,
  progress,
  progressColor,
  progressLabel,
  tooltip,
  change,
}) {
  return (
    <div className={`kpi-card ${color}`}>
      <div className="kpi-header">
        <div className="kpi-label" dangerouslySetInnerHTML={{ __html: label }} />
        {icon && <div className="kpi-icon">{icon}</div>}
      </div>
      <div className="kpi-value">{value}</div>
      {progress !== undefined && (
        <div className="kpi-progress">
          <div className="progress-bar">
            <div
              className={`progress-fill ${progressColor || color}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          {progressLabel && (
            <div className="progress-label">
              <span>{progressLabel[0]}</span>
              <span>{progressLabel[1]}</span>
            </div>
          )}
        </div>
      )}
      {tooltip && <div className="tooltip-text">{tooltip}</div>}
      {change && <div className={`kpi-change ${change.type}`}>{change.text}</div>}
    </div>
  );
}
