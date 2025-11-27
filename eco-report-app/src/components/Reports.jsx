import { useState, useEffect } from 'react';
import './Reports.css';

/**
 * Componente Reports - Dashboard de Reportes
 * Muestra todos los reportes del usuario con estadísticas y filtros
 * 
 * Props:
 * @param {Object} user - Usuario actual para filtrar sus reportes
 * @param {function} onNavigate - Navegar de vuelta al home
 */
function Reports({ user, onNavigate }) {
  const [reports, setReports] = useState([]);      // Reportes del usuario
  const [filter, setFilter] = useState('all');     // Filtro activo

  /**
   * Effect: Cargar reportes del usuario desde localStorage
   * Se ejecuta una vez al montar el componente
   */
  useEffect(() => {
    const allReports = JSON.parse(localStorage.getItem('reports') || '[]');
    // Filtrar solo los reportes del usuario actual
    const userReports = allReports.filter(r => r.userId === user.id);
    setReports(userReports);
  }, [user.id]);

  // Aplicar filtro por tipo de problema
  const filteredReports = filter === 'all' 
    ? reports 
    : reports.filter(r => r.type === filter);

  /**
   * Convierte el código de tipo a etiqueta legible con emoji
   * @param {string} type - Código del tipo (ruido, basura, etc.)
   * @returns {string} Etiqueta formateada con emoji
   */
  const getTypeLabel = (type) => {
    const labels = {
      ruido: '🔊 Ruido',
      basura: '🗑️ Basura',
      humo: '💨 Aire/Humo',
      agua: '💧 Agua',
      deforestacion: '🌳 Deforestación',
      otro: '⚠️ Otro'
    };
    return labels[type] || type;
  };

  // Calcular estadísticas por tipo de problema
  const stats = {
    total: reports.length,
    ruido: reports.filter(r => r.type === 'ruido').length,
    basura: reports.filter(r => r.type === 'basura').length,
    humo: reports.filter(r => r.type === 'humo').length,
    agua: reports.filter(r => r.type === 'agua').length,
  };

  return (
    <div className="reports-container">
      {/* Header con botón de volver */}
      <header className="reports-header">
        <button onClick={() => onNavigate('home')} className="btn-back">← Volver</button>
        <h1>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
          Mis Reportes Ambientales
        </h1>
      </header>

      <div className="reports-content">
        {/* Sección de estadísticas - Cards con totales */}
        <div className="stats-grid">
          <div className="stat-card total">
            <h3>{stats.total}</h3>
            <p>Total de Reportes</p>
          </div>
          <div className="stat-card">
            <h3>{stats.ruido}</h3>
            <p>🔊 Ruido</p>
          </div>
          <div className="stat-card">
            <h3>{stats.basura}</h3>
            <p>🗑️ Basura</p>
          </div>
          <div className="stat-card">
            <h3>{stats.humo}</h3>
            <p>💨 Aire/Humo</p>
          </div>
          <div className="stat-card">
            <h3>{stats.agua}</h3>
            <p>💧 Agua</p>
          </div>
        </div>

        {/* Botones de filtro por tipo de problema */}
        <div className="filters">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            Todos ({reports.length})
          </button>
          <button 
            className={filter === 'ruido' ? 'active' : ''} 
            onClick={() => setFilter('ruido')}
          >
            🔊 Ruido
          </button>
          <button 
            className={filter === 'basura' ? 'active' : ''} 
            onClick={() => setFilter('basura')}
          >
            🗑️ Basura
          </button>
          <button 
            className={filter === 'humo' ? 'active' : ''} 
            onClick={() => setFilter('humo')}
          >
            💨 Aire/Humo
          </button>
          <button 
            className={filter === 'agua' ? 'active' : ''} 
            onClick={() => setFilter('agua')}
          >
            💧 Agua
          </button>
        </div>

        {/* Lista de reportes filtrados */}
        <div className="reports-list">
          {/* Mostrar mensaje si no hay reportes */}
          {filteredReports.length === 0 ? (
            <div className="empty-state">
              <p>📭 No tienes reportes {filter !== 'all' ? 'de este tipo' : 'aún'}</p>
              <button onClick={() => onNavigate('new-report')} className="btn-create">
                Crear mi primer reporte
              </button>
            </div>
          ) : (
            // Mapear y mostrar cada reporte como card
            filteredReports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header-info">
                  <span className="report-type">{getTypeLabel(report.type)}</span>
                  <span className="report-date">
                    {new Date(report.date).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="report-body">
                  <h3>📍 {report.location}</h3>
                  <p className="report-description">{report.description}</p>
                  
                  {report.image && (
                    <div className="report-image">
                      <img src={report.image} alt="Evidencia" />
                    </div>
                  )}
                  
                  {report.aiRecommendation && (
                    <div className="report-ai">
                      <h4>💡 Recomendación de IA:</h4>
                      <p>{report.aiRecommendation}</p>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;
