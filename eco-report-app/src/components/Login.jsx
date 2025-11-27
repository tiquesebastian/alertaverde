import { useState } from 'react';
import './Login.css';

/**
 * Componente Login
 * Permite a usuarios existentes iniciar sesión en la aplicación
 * 
 * Props:
 * @param {function} onLogin - Callback ejecutado cuando el login es exitoso
 * @param {function} onSwitchToRegister - Callback para cambiar a vista de registro
 */
function Login({ onLogin, onSwitchToRegister }) {
  // Estados locales del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  /**
   * Maneja el envío del formulario de login
   * Valida credenciales contra usuarios guardados en localStorage
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Limpiar errores previos

    // Obtener usuarios registrados del localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Buscar usuario con email y contraseña coincidentes
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Login exitoso: guardar sesión y notificar
      localStorage.setItem('currentUser', JSON.stringify(user));
      onLogin(user);
    } else {
      // Credenciales inválidas: mostrar error
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
            <path d="M7 20h10"/>
            <path d="M12 20c-2.5 0-4.5-3-4.5-7s2-7 4.5-7 4.5 3 4.5 7-2 7-4.5 7z"/>
            <path d="M12 6V2"/>
          </svg>
          Alerta Verde - Iniciar Sesión
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
            />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="btn-primary">Iniciar Sesión</button>
        </form>
        <p className="switch-auth">
          ¿No tienes cuenta? <a onClick={onSwitchToRegister}>Regístrate aquí</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
