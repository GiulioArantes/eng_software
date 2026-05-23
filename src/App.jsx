import { AppProvider, useApp } from './context/AppContext';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';

function AppContent() {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) return <Login />;
  return <MainLayout />;
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
