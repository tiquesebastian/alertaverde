import { useState } from 'react';
import './NewReport.css';

/**
 * Componente NewReport - Formulario de Creación de Reportes
 * Permite crear reportes ambientales con descripción, ubicación e imagen
 * Integra IA para obtener recomendaciones automáticas
 * 
 * Props:
 * @param {Object} user - Usuario que crea el reporte
 * @param {function} onNavigate - Navegar a otras vistas
 * @param {function} onGetAIRecommendation - Obtener recomendación de IA
 */
function NewReport({ user, onNavigate, onGetAIRecommendation }) {
  // Estados del formulario
  const [type, setType] = useState('');              // Tipo de problema
  const [description, setDescription] = useState(''); // Descripción detallada
  const [location, setLocation] = useState('');      // Ubicación del incidente
  const [image, setImage] = useState(null);          // Imagen en base64
  const [aiRecommendation, setAiRecommendation] = useState(''); // Respuesta de IA
  const [loading, setLoading] = useState(false);     // Estado de carga

  /**
   * Maneja la selección y conversión de imagen a base64
   * Genera preview de la imagen seleccionada
   */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // Guardar imagen como data URL (base64)
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Solicita ayuda de la IA para el reporte actual
   * Envía tipo y descripción para obtener recomendaciones
   */
  const handleGetAIHelp = async () => {
    if (!description) {
      alert('Por favor, escribe una descripción primero');
      return;
    }

    setLoading(true); // Mostrar indicador de carga
    const recommendation = await onGetAIRecommendation(type, description);
    setAiRecommendation(recommendation);
    setLoading(false);
  };

  /**
   * Envía el formulario y guarda el reporte
   * Almacena en localStorage y navega a la lista de reportes
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Obtener reportes existentes
    const reports = JSON.parse(localStorage.getItem('reports') || '[]');
    
    // Crear objeto del nuevo reporte
    const newReport = {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      type,
      description,
      location,
      image,
      aiRecommendation,
      date: new Date().toISOString(),
    };
    
    // Agregar y guardar
    reports.push(newReport);
    localStorage.setItem('reports', JSON.stringify(reports));
    
    alert('¡Reporte creado exitosamente! 🌱');
    onNavigate('reports'); // Ir a ver reportes
  };

  return (
    <div className="new-report-container">
      <header className="report-header">
        <button onClick={() => onNavigate('home')} className="btn-back">← Volver</button>
        <h1>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="12" y1="18" x2="12" y2="12"/>
            <line x1="9" y1="15" x2="15" y2="15"/>
          </svg>
          Nuevo Reporte Ambiental
        </h1>
      </header>

      <div className="report-content">
        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label>Tipo de Problema</label>
            <select value={type} onChange={(e) => setType(e.target.value)} required>
              <option value="">Selecciona un tipo</option>
              <option value="ruido">🔊 Contaminación por Ruido</option>
              <option value="basura">🗑️ Acumulación de Basura</option>
              <option value="humo">💨 Contaminación del Aire / Humo</option>
              <option value="agua">💧 Contaminación del Agua</option>
              <option value="deforestacion">🌳 Deforestación</option>
              <option value="otro">⚠️ Otro</option>
            </select>
          </div>

          <div className="form-group">
            <label>Descripción del Problema</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows="5"
              placeholder="Describe detalladamente el problema ambiental que observaste..."
            />
          </div>

          <div className="form-group">
            <label>Ubicación</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              placeholder="Calle, barrio, ciudad..."
            />
          </div>

          <div className="form-group">
            <label>Imagen (opcional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            {image && (
              <div className="image-preview">
                <img src={image} alt="Preview" />
              </div>
            )}
          </div>

          <button 
            type="button" 
            onClick={handleGetAIHelp} 
            className="btn-ai"
            disabled={loading}
          >
            {loading ? '🤔 Analizando...' : '🤖 Obtener Recomendación de IA'}
          </button>

          {aiRecommendation && (
            <div className="ai-recommendation">
              <h3>💡 Recomendación de la IA:</h3>
              <p>{aiRecommendation}</p>
            </div>
          )}

          <button type="submit" className="btn-submit">
            ✅ Crear Reporte
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewReport;
