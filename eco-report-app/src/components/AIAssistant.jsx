import { useState } from 'react';
import './AIAssistant.css';

/**
 * Componente AIAssistant - Chat Interactivo con IA
 * Proporciona un asistente virtual para consultas ambientales
 * Incluye preguntas rápidas y chat personalizado
 * 
 * Props:
 * @param {function} onNavigate - Navegar de vuelta al home
 * @param {function} onAskAI - Función para enviar preguntas a la IA
 */
function AIAssistant({ onNavigate, onAskAI }) {
  // Estado: array de mensajes del chat (user y assistant)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '¡Hola! 👋 Soy tu asistente ambiental con IA. Puedo ayudarte con:\n\n• Consejos sobre problemas ambientales\n• Recomendaciones para reducir contaminación\n• Información sobre reciclaje y sostenibilidad\n• Soluciones para incidentes específicos\n\n¿En qué puedo ayudarte hoy?'
    }
  ]);
  const [input, setInput] = useState('');          // Texto del input
  const [loading, setLoading] = useState(false);   // Estado de carga

  // Preguntas predefinidas para acceso rápido
  const quickQuestions = [
    '¿Cómo puedo reducir la contaminación del agua?',
    '¿Qué hacer con el exceso de basura en mi barrio?',
    '¿Cómo reportar contaminación acústica?',
    'Consejos para reducir emisiones de CO2'
  ];

  /**
   * Envía un mensaje a la IA y muestra la respuesta
   * Actualiza el historial de mensajes
   * @param {string} question - Pregunta a enviar (por defecto usa input)
   */
  const handleSend = async (question = input) => {
    if (!question.trim()) return; // No enviar mensajes vacíos

    // Agregar mensaje del usuario al historial
    const userMessage = { role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setInput(''); // Limpiar input
    setLoading(true); // Mostrar indicador de "escribiendo..."

    // Obtener respuesta de la IA
    const aiResponse = await onAskAI(question);
    
    // Agregar respuesta de la IA al historial
    const assistantMessage = { role: 'assistant', content: aiResponse };
    setMessages(prev => [...prev, assistantMessage]);
    setLoading(false);
  };

  /**
   * Envía una pregunta rápida predefinida
   * @param {string} question - Pregunta del botón clickeado
   */
  const handleQuickQuestion = (question) => {
    handleSend(question);
  };

  return (
    <div className="ai-assistant-container">
      <header className="assistant-header">
        <button onClick={() => onNavigate('home')} className="btn-back">← Volver</button>
        <h1>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            <circle cx="9" cy="16" r="1" fill="white"/>
            <circle cx="15" cy="16" r="1" fill="white"/>
          </svg>
          Asistente Ambiental IA
        </h1>
      </header>

      <div className="assistant-content">
        <div className="chat-container">
          <div className="messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'assistant' ? '🤖' : '👤'}
                </div>
                <div className="message-content">
                  <p>{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message assistant">
                <div className="message-avatar">🤖</div>
                <div className="message-content loading">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="quick-questions">
            <p>Preguntas rápidas:</p>
            <div className="quick-buttons">
              {quickQuestions.map((q, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleQuickQuestion(q)}
                  className="btn-quick"
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe tu pregunta sobre medio ambiente..."
              disabled={loading}
            />
            <button 
              onClick={() => handleSend()} 
              className="btn-send"
              disabled={loading || !input.trim()}
            >
              Enviar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIAssistant;
