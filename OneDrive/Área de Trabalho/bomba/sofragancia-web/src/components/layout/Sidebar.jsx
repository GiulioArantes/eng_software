import { MENU_SECTIONS } from '../../data/navigation';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { currentScreen, navigate, logout } = useApp();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">☆ SOFRAGRÂNCIA</div>
        <div className="subtitle">Sistema Gerencial de Vendas</div>
      </div>
      <div className="sidebar-menu">
        {MENU_SECTIONS.map((group) => (
          <div key={group.section}>
            <div className="menu-section">{group.section}</div>
            {group.items.map((item) => (
              <div
                key={item.id}
                className={`menu-item ${currentScreen === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(item.id)}
                role="button"
                tabIndex={0}
              >
                <span className="icon">{item.icon}</span> {item.label}
              </div>
            ))}
          </div>
        ))}
        <div className="menu-section">Sistema</div>
        <div className="menu-item">
          <span className="icon">⚙️</span> Configurações
        </div>
        <div className="menu-item" onClick={logout} role="button" tabIndex={0}>
          <span className="icon">🚪</span> Sair
        </div>
      </div>
    </div>
  );
}
