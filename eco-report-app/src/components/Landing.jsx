import './Landing.css';

/**
 * Componente Landing - Página de Bienvenida
 * Primera vista que ve el usuario al entrar a la aplicación
 * Presenta el propósito, características y acceso a Login/Registro
 * 
 * Props:
 * @param {function} onNavigate - Función para navegar a Login o Registro
 */
function Landing({ onNavigate }) {
  return (
    <div className="landing-container">
      {/* Hero Section - Sección principal con gradiente verde */}
      <div className="landing-hero">
        <div className="landing-content">
          {/* Logo y nombre de la app */}
          <div className="logo-section">
            <div className="logo-icon">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <h1 className="app-name">Alerta Verde</h1>
            <p className="tagline">Tu voz por un ambiente mejor</p>
          </div>

          {/* Descripción principal */}
          <div className="hero-description">
            <h2>Sistema Inteligente de Reportes Ambientales</h2>
            <p>
              Conecta a los ciudadanos con soluciones ambientales respaldadas por 
              Inteligencia Artificial. Reporta problemas, recibe orientación experta 
              y contribuye a un futuro más sostenible.
            </p>
          </div>

          {/* Botones de acción principales */}
          <div className="action-buttons">
            <button onClick={() => onNavigate('login')} className="btn-primary-landing">
              Iniciar Sesión
            </button>
            <button onClick={() => onNavigate('register')} className="btn-secondary-landing">
              Registrarse Gratis
            </button>
          </div>
        </div>
      </div>

      <section className="features-section">
        <h3>¿Por qué usar Alerta Verde?</h3>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </div>
            <h4>Reporta Fácilmente</h4>
            <p>
              Documenta problemas ambientales en tu comunidad: ruido, basura, 
              contaminación del agua o aire en minutos.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                <circle cx="9" cy="16" r="1" fill="#059669"/>
                <circle cx="15" cy="16" r="1" fill="#059669"/>
              </svg>
            </div>
            <h4>IA Especializada</h4>
            <p>
              Recibe recomendaciones inteligentes y pasos de acción concretos 
              generados por inteligencia artificial ambiental.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="6"/>
                <circle cx="12" cy="12" r="2" fill="#059669"/>
              </svg>
            </div>
            <h4>Acciones Efectivas</h4>
            <p>
              Aprende a quién contactar, qué hacer y cómo maximizar el impacto 
              de tu reporte para generar cambios reales.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <h4>Seguimiento Organizado</h4>
            <p>
              Mantén un historial de todos tus reportes con estadísticas y 
              filtros para ver tu impacto ambiental.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <line x1="9" y1="10" x2="15" y2="10"/>
                <line x1="9" y1="14" x2="13" y2="14"/>
              </svg>
            </div>
            <h4>Asistente Virtual</h4>
            <p>
              Consulta dudas ambientales 24/7 con nuestro asistente de IA que 
              te guía en cada paso.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <h4>Impacto Real</h4>
            <p>
              Forma parte de una comunidad activa que trabaja por ciudades 
              más limpias y sostenibles.
            </p>
          </div>
        </div>
      </section>

      <section className="problems-section">
        <h3>Problemas que Puedes Reportar</h3>
        <div className="problems-list">
          <div className="problem-badge">🔊 Contaminación Acústica</div>
          <div className="problem-badge">🗑️ Acumulación de Basura</div>
          <div className="problem-badge">💨 Contaminación del Aire</div>
          <div className="problem-badge">💧 Contaminación del Agua</div>
          <div className="problem-badge">🌳 Deforestación Urbana</div>
          <div className="problem-badge">⚠️ Otros Incidentes</div>
        </div>
      </section>

      <section className="how-it-works">
        <h3>¿Cómo Funciona?</h3>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <h4>Regístrate</h4>
            <p>Crea tu cuenta gratuita en segundos</p>
          </div>
          <div className="arrow">→</div>
          <div className="step-item">
            <div className="step-number">2</div>
            <h4>Reporta</h4>
            <p>Describe el problema ambiental que observaste</p>
          </div>
          <div className="arrow">→</div>
          <div className="step-item">
            <div className="step-number">3</div>
            <h4>Recibe IA</h4>
            <p>Obtén recomendaciones inteligentes al instante</p>
          </div>
          <div className="arrow">→</div>
          <div className="step-item">
            <div className="step-number">4</div>
            <h4>Actúa</h4>
            <p>Sigue los pasos y genera cambio real</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h3>Comienza Hoy Mismo</h3>
        <p>Únete a la comunidad que está haciendo la diferencia</p>
        <div className="cta-buttons">
          <button onClick={() => onNavigate('register')} className="btn-cta-primary">
            Crear Cuenta Gratis
          </button>
          <button onClick={() => onNavigate('login')} className="btn-cta-secondary">
            Ya Tengo Cuenta
          </button>
        </div>
      </section>

      <footer className="landing-footer">
        <p>🌍 Alerta Verde - Por un futuro más sostenible</p>
        <p className="footer-year">© 2025 - Desarrollado con 💚 para el medio ambiente</p>
      </footer>
    </div>
  );
}

export default Landing;
