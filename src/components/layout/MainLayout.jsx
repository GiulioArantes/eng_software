import GlobalFilterBar from './GlobalFilterBar';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ScreenRouter from '../../pages/ScreenRouter';
import Toast from '../ui/Toast';

export default function MainLayout() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <GlobalFilterBar />
        <ScreenRouter />
      </div>
      <Toast />
    </>
  );
}
