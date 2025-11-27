/**
 * SERVICIO DE INTELIGENCIA ARTIFICIAL
 * 
 * Este módulo maneja toda la integración con OpenAI (ChatGPT)
 * Incluye un sistema de fallback que funciona sin API key
 * 
 * Funciones principales:
 * - chat(): Envía mensajes al asistente de IA
 * - getReportRecommendation(): Obtiene recomendaciones para reportes
 * - getFallbackResponse(): Respuestas predefinidas cuando no hay API
 */

// API Key de OpenAI (configurar con tu clave real para producción)
const OPENAI_API_KEY = ''; // Reemplaza con tu API key real o deja vacío para modo fallback

export const aiService = {
  /**
   * Envía un mensaje al modelo de ChatGPT
   * Si falla o no hay API key, usa respuestas predefinidas
   * 
   * @param {string} message - Mensaje/pregunta del usuario
   * @returns {Promise<string>} Respuesta de la IA
   */
  async chat(message) {
    // Si no hay API key válida, usar directamente el fallback (sin hacer llamadas que fallarán)
    if (!OPENAI_API_KEY || OPENAI_API_KEY === '' || OPENAI_API_KEY === 'TU_API_KEY_AQUI') {
      return this.getFallbackResponse(message);
    }

    try {
      // Intentar conectar con la API de OpenAI
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}` // Autenticación con API key
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo', // Modelo de ChatGPT
          messages: [
            {
              role: 'system',
              // Instrucciones para el comportamiento del asistente
              content: 'Eres un asistente ambiental experto que ayuda a las personas con problemas de contaminación y medio ambiente. Proporciona consejos prácticos, soluciones y recomendaciones claras y concisas en español.'
            },
            {
              role: 'user',
              content: message // Mensaje del usuario
            }
          ],
          max_tokens: 500,      // Límite de respuesta
          temperature: 0.7       // Creatividad (0-1, más alto = más creativo)
        })
      });

      if (!response.ok) {
        throw new Error('Error en la API de OpenAI');
      }

      // Extraer respuesta del JSON
      const data = await response.json();
      return data.choices[0].message.content;
      
    } catch (error) {
      console.error('Error al conectar con OpenAI:', error);
      // FALLBACK: Si falla la API o no hay key, usar respuestas predefinidas
      return this.getFallbackResponse(message);
    }
  },

  /**
   * Genera recomendaciones específicas para un reporte ambiental
   * 
   * @param {string} type - Tipo de problema (ruido, basura, agua, etc.)
   * @param {string} description - Descripción detallada del problema
   * @returns {Promise<string>} Recomendaciones y pasos de acción
   */
  async getReportRecommendation(type, description) {
    // Construir prompt específico para reportes
    const prompt = `Como experto ambiental, analiza este reporte de incidente:
Tipo: ${type}
Descripción: ${description}

Proporciona recomendaciones específicas y pasos de acción concretos que el ciudadano puede tomar.`;

    return await this.chat(prompt);
  },

  /**
   * Sistema de respuestas predefinidas (fallback)
   * Se usa cuando no hay conexión con OpenAI o no hay API key
   * Analiza palabras clave para dar respuestas relevantes
   * 
   * @param {string} message - Mensaje del usuario
   * @returns {string} Respuesta predefinida según el tema
   */
  getFallbackResponse(message) {
    const lowerMsg = message.toLowerCase(); // Convertir a minúsculas para comparar
    
    // CASO 1: Contaminación del agua
    if (lowerMsg.includes('agua') || lowerMsg.includes('contaminación del agua')) {
      return `💧 Recomendaciones para contaminación del agua:

1. Documenta el incidente con fotos y ubicación exacta
2. Reporta a las autoridades ambientales locales (OEFA, municipalidad)
3. No consumas ni uses el agua afectada
4. Evita el contacto directo con agua contaminada
5. Comparte el reporte en redes sociales para mayor visibilidad
6. Si es grave, contacta medios de comunicación locales

Puedes llamar a la línea verde del Ministerio del Ambiente.`;
    }
    
    if (lowerMsg.includes('basura') || lowerMsg.includes('residuos')) {
      return `🗑️ Acciones para problemas de basura:

1. Toma fotografías del área afectada
2. Reporta a la municipalidad de tu distrito
3. Organiza una jornada de limpieza vecinal
4. Contacta con asociaciones ambientales locales
5. Promueve el reciclaje en tu comunidad
6. Solicita más contenedores de basura en la zona

La participación ciudadana es clave para mantener limpio nuestro entorno.`;
    }
    
    if (lowerMsg.includes('ruido') || lowerMsg.includes('acústica') || lowerMsg.includes('sonido')) {
      return `🔊 Cómo abordar contaminación acústica:

1. Registra los horarios y niveles de ruido
2. Reúne evidencia (videos, grabaciones)
3. Habla con los responsables de forma amigable primero
4. Si persiste, reporta a la municipalidad
5. La Policía Nacional puede intervenir en casos graves
6. Consulta las ordenanzas locales sobre ruido

Los límites permitidos son 60dB de día y 50dB de noche en zonas residenciales.`;
    }
    
    if (lowerMsg.includes('humo') || lowerMsg.includes('aire') || lowerMsg.includes('co2')) {
      return `💨 Acciones contra contaminación del aire:

1. Identifica la fuente de emisión
2. Reporta a las autoridades ambientales (OEFA)
3. Evita actividades al aire libre durante alta contaminación
4. Usa mascarilla si es necesario
5. Promueve el uso de transporte público y bicicletas
6. Apoya iniciativas de reforestación urbana

Tú también puedes reducir emisiones: camina, usa bici o transporte público.`;
    }
    
    return `🌱 Consejos generales ambientales:

• Documenta siempre con fotos y ubicación
• Reporta a autoridades competentes
• Organiza acciones comunitarias
• Educa a otros sobre el problema
• Sé persistente en tu reporte
• Comparte en redes sociales

Cada acción cuenta. ¡Gracias por cuidar el medio ambiente!`;
  }
};
