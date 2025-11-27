import './Home.css';

/**
 * Componente Home - Dashboard Principal
 * Vista central de la aplicación donde el usuario accede a todas las funciones
 * 
 * Props:
 * @param {Object} user - Datos del usuario actual (name, email, etc.)
 * @param {function} onNavigate - Función para navegar a otras vistas
 * @param {function} onLogout - Función para cerrar sesión
 */
function Home({ user, onNavigate, onLogout }) {
  return (
    <div className="home-container">
      {/* Header con nombre de app, usuario y botón de logout */}
      <header className="home-header">
        <h1>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          Alerta Verde
        </h1>
        <div className="user-info">
          <span>Hola, {user.name}</span>
          <button onClick={onLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Sección hero con título y descripción */}
      <section className="hero">
        <h2>Sistema Inteligente de Reportes Ambientales</h2>
        <p>Tu voz importa. Reporta problemas ambientales y recibe asistencia inteligente en tiempo real.</p>
      </section>

      {/* Sección de características principales - 3 cards con accesos rápidos */}
      <section className="features">
        {/* Card 1: Crear Reporte */}
        <div className="feature-card">
          <div className="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
          </div>
          <h3>Reporta Incidentes</h3>
          <p>Registra problemas ambientales: ruido, basura, contaminación del agua o aire.</p>
          <button onClick={() => onNavigate('new-report')} className="btn-feature">
            Crear Reporte
          </button>
        </div>

        {/* Card 2: Asistente IA */}
        <div className="feature-card">
          <div className="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              <circle cx="9" cy="16" r="1" fill="#059669"/>
              <circle cx="15" cy="16" r="1" fill="#059669"/>
            </svg>
          </div>
          <h3>Asistente IA</h3>
          <p>Recibe recomendaciones y soluciones inteligentes para problemas ambientales.</p>
          <button onClick={() => onNavigate('ai-assistant')} className="btn-feature">
            Consultar IA
          </button>
        </div>

        {/* Card 3: Ver Reportes */}
        <div className="feature-card">
          <div className="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </div>
          <h3>Mis Reportes</h3>
          <p>Visualiza todos tus reportes y el resumen de la situación ambiental.</p>
          <button onClick={() => onNavigate('reports')} className="btn-feature">
            Ver Reportes
          </button>
        </div>
      </section>

      <section className="info-section">
        <h3>¿Cómo funciona?</h3>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <p>Identifica un problema ambiental en tu ciudad</p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <p>Crea un reporte con descripción y ubicación</p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <p>La IA analiza y propone soluciones</p>
          </div>
          <div className="step">
            <span className="step-number">4</span>
            <p>Recibe orientación para tomar acción</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <h4>🌱</h4>
          <p>Soluciones Inteligentes</p>
        </div>
        <div className="stat">
          <h4>⚡</h4>
          <p>Respuestas en Tiempo Real</p>
        </div>
        <div className="stat">
          <h4>🌍</h4>
          <p>Impacto Ambiental</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
