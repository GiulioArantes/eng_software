import { useApp } from '../../context/AppContext';

export default function GlobalFilterBar() {
  const {
    canal,
    setCanal,
    periodPreset,
    setPeriodPreset,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    infoChip,
    applyPeriodPreset,
    applyGlobalFilters,
    resetGlobalFilters,
    setFilterLabel,
  } = useApp();

  const onPresetChange = (e) => {
    const val = e.target.value;
    setPeriodPreset(val);
    if (val !== 'custom') applyPeriodPreset(val);
  };

  const onDateChange = () => {
    setPeriodPreset('custom');
    setFilterLabel(`${dateFrom} → ${dateTo}`);
  };

  return (
    <div className="global-filter-bar" id="global-filter-bar">
      <span className="gfb-label">🔍 Filtros:</span>
      <div className="gfb-sep" />
      <span className="gfb-label">Canal:</span>
      <button
        type="button"
        className={`canal-btn ${canal === 'todos' ? 'active-all' : ''}`}
        onClick={() => setCanal('todos')}
      >
        🏪 Todos
      </button>
      <button
        type="button"
        className={`canal-btn ${canal === 'Farmácia' ? 'active-farm' : ''}`}
        onClick={() => setCanal('Farmácia')}
      >
        🏥 Farmácias
      </button>
      <button
        type="button"
        className={`canal-btn ${canal === 'Perfumaria' ? 'active-perf' : ''}`}
        onClick={() => setCanal('Perfumaria')}
      >
        💎 Perfumarias
      </button>
      <div className="gfb-sep" />
      <span className="gfb-label">Data:</span>
      <select
        id="gfb-period-preset"
        value={periodPreset}
        onChange={onPresetChange}
        style={{
          padding: '6px 10px',
          border: '1px solid #ddd',
          borderRadius: 8,
          fontSize: 12,
          fontWeight: 600,
          color: '#333',
          background: '#fff',
          cursor: 'pointer',
        }}
      >
        <option value="month">Este Mês</option>
        <option value="today">Hoje</option>
        <option value="week">Esta Semana</option>
        <option value="quarter">Trimestre</option>
        <option value="year">Este Ano</option>
        <option value="custom">Personalizado</option>
      </select>
      <input
        type="date"
        id="gfb-date-from"
        value={dateFrom}
        onChange={(e) => {
          setDateFrom(e.target.value);
          onDateChange();
        }}
        style={{
          padding: '6px 10px',
          border: '1px solid #ddd',
          borderRadius: 8,
          fontSize: 12,
          color: '#333',
        }}
      />
      <span style={{ color: '#aaa', fontSize: 12 }}>até</span>
      <input
        type="date"
        id="gfb-date-to"
        value={dateTo}
        onChange={(e) => {
          setDateTo(e.target.value);
          onDateChange();
        }}
        style={{
          padding: '6px 10px',
          border: '1px solid #ddd',
          borderRadius: 8,
          fontSize: 12,
          color: '#333',
        }}
      />
      <div className="gfb-sep" />
      <span className="filter-info-chip">{infoChip}</span>
      <button type="button" className="gfb-reset-btn" onClick={resetGlobalFilters}>
        ↺ Limpar
      </button>
      <button type="button" className="gfb-apply-btn" onClick={() => applyGlobalFilters()}>
        ✔ Aplicar Filtros
      </button>
    </div>
  );
}
