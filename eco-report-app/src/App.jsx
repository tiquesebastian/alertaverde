// Importaciones de React y componentes
import { useState, useEffect } from 'react';

// Importación de todos los componentes de vistas
import Landing from './components/Landing';     // Página de bienvenida inicial
import Login from './components/Login';         // Vista de inicio de sesión
import Register from './components/Register';   // Vista de registro de usuarios
import Home from './components/Home';           // Dashboard principal del usuario
import NewReport from './components/NewReport'; // Formulario para crear reportes
import AIAssistant from './components/AIAssistant'; // Chat con asistente IA
import Reports from './components/Reports';     // Lista y estadísticas de reportes

// Servicio de integración con IA (OpenAI)
import { aiService } from './services/aiService';
import './App.css';

/**
 * Componente principal de la aplicación
 * Maneja el enrutamiento entre vistas y el estado global del usuario
 */
function App() {
  // Estado para controlar qué vista mostrar (landing, login, home, etc.)
  const [currentView, setCurrentView] = useState('landing');
  
  // Estado del usuario actual logueado (null si no hay sesión)
  const [currentUser, setCurrentUser] = useState(null);

  /**
   * Effect Hook: Se ejecuta al cargar la aplicación
   * Verifica si hay una sesión guardada en localStorage
   * Si existe, restaura la sesión del usuario
   */
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentView('home'); // Ir directo al home si hay sesión activa
    }
  }, []);

  /**
   * Maneja el inicio de sesión exitoso
   * @param {Object} user - Datos del usuario que inició sesión
   */
  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentView('home');
  };

  /**
   * Maneja el registro exitoso de un nuevo usuario
   * @param {Object} user - Datos del usuario recién registrado
   */
  const handleRegister = (user) => {
    setCurrentUser(user);
    setCurrentView('home');
  };

  /**
   * Maneja el cierre de sesión
   * Limpia el localStorage y regresa al landing
   */
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentView('landing');
  };

  /**
   * Función de navegación entre vistas
   * @param {string} view - Nombre de la vista a mostrar
   */
  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  /**
   * Obtiene recomendación de IA para un reporte específico
   * @param {string} type - Tipo de problema ambiental
   * @param {string} description - Descripción del problema
   * @returns {Promise<string>} Recomendación generada por IA
   */
  const handleGetAIRecommendation = async (type, description) => {
    return await aiService.getReportRecommendation(type, description);
  };

  /**
   * Envía una pregunta al asistente de IA
   * @param {string} question - Pregunta del usuario
   * @returns {Promise<string>} Respuesta de la IA
   */
  const handleAskAI = async (question) => {
    return await aiService.chat(question);
  };

  // Renderizado condicional: muestra solo la vista activa según currentView
  return (
    <div className="app">
      {/* Vista Landing: Página de bienvenida inicial */}
      {currentView === 'landing' && (
        <Landing onNavigate={handleNavigate} />
      )}
      
      {/* Vista Login: Inicio de sesión */}
      {currentView === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onSwitchToRegister={() => setCurrentView('register')}
        />
      )}
      
      {/* Vista Register: Registro de nuevos usuarios */}
      {currentView === 'register' && (
        <Register 
          onRegister={handleRegister}
          onSwitchToLogin={() => setCurrentView('login')}
        />
      )}
      
      {/* Vista Home: Dashboard principal (requiere autenticación) */}
      {currentView === 'home' && currentUser && (
        <Home 
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}
      
      {/* Vista New Report: Formulario para crear reportes (requiere autenticación) */}
      {currentView === 'new-report' && currentUser && (
        <NewReport 
          user={currentUser}
          onNavigate={handleNavigate}
          onGetAIRecommendation={handleGetAIRecommendation}
        />
      )}
      
      {/* Vista AI Assistant: Chat con asistente IA (requiere autenticación) */}
      {currentView === 'ai-assistant' && currentUser && (
        <AIAssistant 
          onNavigate={handleNavigate}
          onAskAI={handleAskAI}
        />
      )}
      
      {/* Vista Reports: Lista de reportes y estadísticas (requiere autenticación) */}
      {currentView === 'reports' && currentUser && (
        <Reports 
          user={currentUser}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}

export default App;
