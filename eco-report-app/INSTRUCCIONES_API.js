// INSTRUCCIONES PARA CONFIGURAR LA API DE OPENAI
// ================================================

/*
OPCIÓN 1: Usar con API de OpenAI (Recomendado para producción)
--------------------------------------------------------------

1. Ve a: https://platform.openai.com/api-keys
2. Inicia sesión o crea una cuenta
3. Crea una nueva API key
4. Copia la clave
5. En este archivo (aiService.js), línea 2, reemplaza:
   
   const OPENAI_API_KEY = 'TU_API_KEY_AQUI';
   
   por:
   
   const OPENAI_API_KEY = 'sk-proj-tu-clave-real-aqui';

6. Guarda el archivo
7. La aplicación ahora usará GPT-3.5-turbo real

IMPORTANTE: Nunca compartas tu API key en repositorios públicos.
En producción, usa variables de entorno.


OPCIÓN 2: Usar API de Hugging Face (Alternativa gratuita)
----------------------------------------------------------

Si prefieres usar Hugging Face:

1. Crea cuenta en: https://huggingface.co/
2. Ve a Settings > Access Tokens
3. Crea un nuevo token
4. Modifica la función chat() para usar:
   
   'https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill'


OPCIÓN 3: Usar Google Gemini (Alternativa)
-------------------------------------------

1. Ve a: https://makersuite.google.com/app/apikey
2. Crea una API key
3. Modifica el código para usar la API de Gemini


OPCIÓN 4: Sin API (Modo por defecto)
-------------------------------------

La aplicación funciona SIN API usando respuestas inteligentes predefinidas.
El sistema incluye un fallback automático con recomendaciones específicas para:

- Contaminación del agua
- Problemas de basura
- Contaminación acústica/ruido
- Contaminación del aire/humo
- Consejos generales ambientales

Esta opción es perfecta para demostración y desarrollo.


COSTOS DE APIs
--------------

OpenAI GPT-3.5-turbo:
- ~$0.0015 por 1,000 tokens de entrada
- ~$0.002 por 1,000 tokens de salida
- Muy económico para uso moderado

Hugging Face:
- Gratis con límites de tasa
- Perfecto para desarrollo

Google Gemini:
- Plan gratuito generoso
- Buena alternativa


RECOMENDACIÓN
-------------

Para el bootcamp: Usa el modo SIN API (por defecto)
Para producción: Configura OpenAI o Gemini

*/

// La configuración actual ya incluye el fallback,
// así que la app funciona perfectamente sin API key.
