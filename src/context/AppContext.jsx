import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { computeDashboardKpis, getClientesByCanal, getCotasByCanal } from '../data/mockData';

const AppContext = createContext(null);

const defaultFrom = '2026-03-01';
const defaultTo = '2026-03-31';

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [canal, setCanal] = useState('todos');
  const [periodPreset, setPeriodPreset] = useState('month');
  const [dateFrom, setDateFrom] = useState(defaultFrom);
  const [dateTo, setDateTo] = useState(defaultTo);
  const [filterLabel, setFilterLabel] = useState('Março/2026');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const kpis = useMemo(() => computeDashboardKpis(canal), [canal]);
  const cotas = useMemo(() => getCotasByCanal(canal), [canal]);
  const clientes = useMemo(() => getClientesByCanal(canal), [canal]);

  const infoChip = useMemo(() => {
    const canalLabel = canal === 'todos' ? 'Todos os canais' : `${canal}s`;
    return `${filterLabel} · ${canalLabel}`;
  }, [canal, filterLabel]);

  const login = useCallback((user, pass) => {
    if (user === 'admin' && pass === 'admin') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentScreen('dashboard');
  }, []);

  const navigate = useCallback((screenId) => {
    setCurrentScreen(screenId);
  }, []);

  const applyPeriodPreset = useCallback((preset) => {
    const today = new Date();
    const to = today.toISOString().split('T')[0];
    let from = to;

    if (preset === 'today') {
      from = to;
    } else if (preset === 'week') {
      const d = new Date(today);
      d.setDate(d.getDate() - 6);
      from = d.toISOString().split('T')[0];
    } else if (preset === 'month') {
      from = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-01`;
    } else if (preset === 'quarter') {
      const d = new Date(today);
      d.setMonth(d.getMonth() - 2);
      d.setDate(1);
      from = d.toISOString().split('T')[0];
    } else if (preset === 'year') {
      from = `${today.getFullYear()}-01-01`;
    } else {
      return;
    }

    setDateFrom(from);
    setDateTo(to);
    setPeriodPreset(preset);
    const labels = {
      today: 'Hoje',
      week: 'Esta Semana',
      month: 'Este Mês',
      quarter: 'Trimestre',
      year: 'Este Ano',
    };
    setFilterLabel(labels[preset] || `${from} → ${to}`);
  }, []);

  const applyGlobalFilters = useCallback(
    (silent = false) => {
      setFilterLabel(`${dateFrom} → ${dateTo}`);
      if (!silent) {
        const canalLabel = canal === 'todos' ? 'Todos os canais' : `${canal}s`;
        showToast(`✅ Filtro aplicado: ${dateFrom} → ${dateTo} · ${canalLabel}`, 'success');
      }
    },
    [canal, dateFrom, dateTo, showToast],
  );

  const resetGlobalFilters = useCallback(() => {
    setCanal('todos');
    setPeriodPreset('month');
    setDateFrom(defaultFrom);
    setDateTo(defaultTo);
    setFilterLabel('Março/2026');
    showToast('↺ Filtros restaurados', 'info');
  }, [showToast]);

  const value = {
    isAuthenticated,
    currentScreen,
    canal,
    setCanal,
    periodPreset,
    setPeriodPreset,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    filterLabel,
    infoChip,
    toast,
    kpis,
    cotas,
    clientes,
    login,
    logout,
    navigate,
    showToast,
    applyPeriodPreset,
    applyGlobalFilters,
    resetGlobalFilters,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider');
  return ctx;
}
