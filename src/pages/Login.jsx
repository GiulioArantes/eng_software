import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login } = useApp();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(user.trim(), pass)) {
      setError('');
      return;
    }
    setError('Usuário ou senha inválidos. Use admin / admin.');
  };

  return (
    <div id="login-screen" className="login-overlay">
      <div className="login-card">
        <div className="login-card-header">
          <div className="login-card-logo">☆ SOFRAGRÂNCIA</div>
          <div className="login-card-subtitle">Acesso ao Sistema Gerencial</div>
        </div>
        <form id="login-form" className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="login-user">Usuário</label>
            <input
              id="login-user"
              type="text"
              placeholder="Digite o usuário"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>
          <div className="login-field">
            <label htmlFor="login-pass">Senha</label>
            <input
              id="login-pass"
              type="password"
              placeholder="Digite a senha"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
            />
          </div>
          <button className="login-btn" type="submit">
            Entrar
          </button>
          <div className="login-help">
            Acesso simulado: <strong>admin / admin</strong>
          </div>
          {error && (
            <div id="login-error" className="login-error">
              {error}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
