import { useApp } from '../../context/AppContext';

const COLORS = {
  success: '#2ecc71',
  error: '#e74c3c',
  info: '#3498db',
  warning: '#e6a817',
};

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div
      id="toast-msg"
      style={{
        position: 'fixed',
        bottom: 30,
        right: 30,
        background: COLORS[toast.type] || COLORS.success,
        color: '#fff',
        padding: '14px 22px',
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 600,
        zIndex: 9999,
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        maxWidth: 400,
      }}
    >
      {toast.msg}
    </div>
  );
}
