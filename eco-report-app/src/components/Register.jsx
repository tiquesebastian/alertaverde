import { useState } from 'react';
import './Login.css';

/**
 * Componente Register
 * Permite a nuevos usuarios crear una cuenta con validaciones estrictas
 * 
 * Props:
 * @param {function} onRegister - Callback ejecutado cuando el registro es exitoso
 * @param {function} onSwitchToLogin - Callback para cambiar a vista de login
 */
function Register({ onRegister, onSwitchToLogin }) {
  // Estados del formulario
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  /**
   * Valida formato de email usando expresión regular
   * @param {string} email - Email a validar
   * @returns {boolean} true si el email es válido
   */
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Patrón: texto@dominio.extension
    return re.test(email);
  };

  /**
   * Valida seguridad de la contraseña
   * Requisitos: mínimo 8 caracteres, mayúsculas, minúsculas y números
   * @param {string} password - Contraseña a validar
   * @returns {boolean} true si cumple los requisitos
   */
  const validatePassword = (password) => {
    // Regex: (?=.*[a-z]) = minúscula, (?=.*[A-Z]) = mayúscula, (?=.*\d) = número, .{8,} = mín 8 chars
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(password);
  };

  /**
   * Valida formato de número telefónico
   * @param {string} phone - Teléfono a validar
   * @returns {boolean} true si tiene al menos 9 dígitos
   */
  const validatePhone = (phone) => {
    const re = /^[0-9]{9,}$/; // Solo números, mínimo 9 dígitos
    return re.test(phone);
  };

  /**
   * Maneja el envío del formulario de registro
   * Ejecuta todas las validaciones antes de crear el usuario
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Limpiar errores previos

    // VALIDACIÓN 1: Nombre (mínimo 3 caracteres)
    if (name.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres');
      return;
    }

    // VALIDACIÓN 2: Email (formato válido)
    if (!validateEmail(email)) {
      setError('Por favor ingresa un email válido');
      return;
    }

    // VALIDACIÓN 3: Teléfono (mínimo 9 dígitos)
    if (!validatePhone(phone)) {
      setError('El teléfono debe tener al menos 9 dígitos');
      return;
    }

    // VALIDACIÓN 4: Contraseña segura
    if (!validatePassword(password)) {
      setError('La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas y números');
      return;
    }

    // VALIDACIÓN 5: Confirmación de contraseña
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    // Verificar que el email no esté ya registrado
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
      setError('Este email ya está registrado');
      return;
    }

    // Crear nuevo usuario y guardarlo
    const newUser = { id: Date.now(), name, email, phone, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users)); // Guardar en lista de usuarios
    localStorage.setItem('currentUser', JSON.stringify(newUser)); // Iniciar sesión automáticamente
    onRegister(newUser); // Notificar registro exitoso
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
          Alerta Verde - Registro
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Mínimo 3 caracteres"
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="correo@ejemplo.com"
            />
          </div>
          <div className="form-group">
            <label>Teléfono *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="987654321"
            />
          </div>
          <div className="form-group">
            <label>Contraseña *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Mínimo 8 caracteres, mayúsculas y números"
            />
          </div>
          <div className="form-group">
            <label>Confirmar Contraseña *</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Repite tu contraseña"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>
        <p className="switch-auth">
          ¿Ya tienes cuenta? <a onClick={onSwitchToLogin}>Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
