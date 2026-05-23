import { SCREEN_TITLES } from '../../data/navigation';
import { useApp } from '../../context/AppContext';

export default function Topbar() {
  const { currentScreen } = useApp();
  const meta = SCREEN_TITLES[currentScreen] || SCREEN_TITLES.dashboard;

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h2>{meta.title}</h2>
        <div className="breadcrumb">{meta.bread}</div>
      </div>
      <div className="topbar-right">
        <div className="user-info">
          <div className="user-avatar">GV</div>
          <div>
            <div className="user-name">Gerente Vendas</div>
            <div className="user-role">Administrador</div>
          </div>
        </div>
      </div>
    </div>
  );
}
