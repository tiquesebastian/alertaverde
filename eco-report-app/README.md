# 🌍 Alerta Verde - Sistema Inteligente de Reportes Ambientales

Aplicación web para reportar incidentes ambientales con asistencia de Inteligencia Artificial en tiempo real.

## 🎯 Características

- ✅ **Página landing atractiva** con información completa del sistema
- ✅ **Sistema de autenticación robusto** con validaciones estrictas
- ✅ **Cerrar sesión** desde cualquier vista
- 🏠 **Vista de inicio** con descripción del sistema
- 📝 **Creación de reportes** ambientales (tipo, descripción, ubicación, imagen)
- 🤖 **Asistente IA** integrado con recomendaciones inteligentes
- 📊 **Dashboard de reportes** con estadísticas y filtros
- 📱 **Diseño responsive** para móviles y tablets
- 💾 **Persistencia de datos** con localStorage

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en modo desarrollo
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

### 3. (Opcional) Configurar API de OpenAI

Para usar la integración real con OpenAI:

1. Obtén tu API key en: https://platform.openai.com/api-keys
2. Abre el archivo `src/services/aiService.js`
3. Reemplaza `'TU_API_KEY_AQUI'` con tu API key real

**Nota:** La aplicación funciona sin API key usando respuestas inteligentes simuladas.

## 📱 Vistas de la Aplicación

### 0. 🌍 Landing Page (NUEVA!)
- Página de bienvenida atractiva
- Información completa del sistema
- Descripción de características
- Botones para Login/Registro
- Diseño moderno con gradientes verdes

### 1. 👤 Login / Registro
- Formulario de inicio de sesión
- Registro de nuevos usuarios con validaciones estrictas:
  - Nombre mínimo 3 caracteres
  - Email válido
  - Teléfono de 9+ dígitos
  - Contraseña: mínimo 8 caracteres, mayúsculas, minúsculas y números
  - Confirmación de contraseña
- Validación de credenciales
- Almacenamiento en localStorage

### 2. 🏠 Vista de Inicio
- Bienvenida al usuario
- Botón de cerrar sesión
- Descripción del sistema
- Accesos rápidos a las funciones principales
- Guía de cómo funciona

### 3. 📝 Nuevo Reporte
- Selección del tipo de problema ambiental
- Descripción detallada del incidente
- Ubicación del problema
- Carga de imagen (opcional)
- **Botón para obtener recomendación de IA**
- Visualización de sugerencias inteligentes

### 4. 🤖 Asistente IA
- Chat interactivo con IA
- Preguntas rápidas predefinidas
- Consejos y recomendaciones personalizadas
- Orientación sobre problemas ambientales
- Respuestas en tiempo real

### 5. 📊 Mis Reportes
- Lista de todos los reportes creados
- Estadísticas por tipo de problema
- Filtros por categoría
- Visualización de imágenes
- Recomendaciones de IA asociadas

## 🛠️ Tecnologías Utilizadas

- **Frontend:** React 18 + Vite
- **Estilos:** CSS puro con diseño moderno
- **IA:** OpenAI API (GPT-3.5-turbo) con fallback inteligente
- **Almacenamiento:** localStorage para persistencia
- **Responsive:** Mobile-first design

## 🌟 Tipos de Incidentes Soportados

- 🔊 Contaminación por Ruido
- 🗑️ Acumulación de Basura
- 💨 Contaminación del Aire / Humo
- 💧 Contaminación del Agua
- 🌳 Deforestación
- ⚠️ Otros problemas ambientales

## 💡 Funcionalidades de la IA

La IA integrada puede:
- ✅ Analizar descripciones de problemas ambientales
- ✅ Proponer soluciones específicas
- ✅ Sugerir pasos de acción concretos
- ✅ Responder preguntas sobre medio ambiente
- ✅ Dar consejos de sostenibilidad
- ✅ Orientar sobre a quién reportar

## 📦 Estructura del Proyecto

```
eco-report-app/
├── public/                      # Archivos estáticos públicos
│   └── vite.svg                # Icono de Vite
│
├── src/                        # Código fuente de la aplicación
│   ├── components/             # Componentes React de la UI
│   │   ├── Landing.jsx        # 🌍 Página de bienvenida inicial
│   │   ├── Landing.css        #    Estilos del landing (gradientes verdes)
│   │   ├── Login.jsx          # 👤 Vista de inicio de sesión
│   │   ├── Login.css          #    Estilos compartidos Login/Register
│   │   ├── Register.jsx       # ✍️ Vista de registro con validaciones
│   │   ├── Home.jsx           # 🏠 Dashboard principal del usuario
│   │   ├── Home.css           #    Estilos del home (header, cards)
│   │   ├── NewReport.jsx      # 📝 Formulario para crear reportes
│   │   ├── NewReport.css      #    Estilos del formulario
│   │   ├── AIAssistant.jsx    # 🤖 Chat interactivo con IA
│   │   ├── AIAssistant.css    #    Estilos del chat (burbujas, input)
│   │   ├── Reports.jsx        # 📊 Lista y estadísticas de reportes
│   │   └── Reports.css        #    Estilos del dashboard de reportes
│   │
│   ├── services/               # Lógica de negocio y APIs
│   │   └── aiService.js       # 🧠 Integración con OpenAI + fallback
│   │
│   ├── App.jsx                # 🎯 Componente raíz y router
│   ├── App.css                #    Estilos globales
│   ├── main.jsx               # 🚀 Punto de entrada de React
│   └── index.css              #    Reset y estilos base
│
├── index.html                 # HTML principal
├── package.json               # Dependencias y scripts
├── vite.config.js             # Configuración de Vite
├── eslint.config.js           # Configuración de ESLint
├── README.md                  # Este archivo
├── CHECKLIST.md               # Lista de requisitos cumplidos
├── GUIA_DE_USO.md            # Guía de uso detallada
└── INSTRUCCIONES_API.js      # Configuración de OpenAI
```

## 🔍 Descripción de Cada Componente

### 📁 **Componentes de Navegación y Autenticación**

#### `Landing.jsx` 🌍
- **Propósito**: Página de bienvenida inicial de la aplicación
- **Funcionalidad**:
  - Presenta el nombre y propósito de la aplicación
  - Muestra características principales con iconos
  - Lista tipos de problemas ambientales soportados
  - Explica el flujo de trabajo en 4 pasos
  - Botones para ir a Login o Registro
- **Props**: `onNavigate` - función para cambiar de vista
- **Estilos**: Gradientes verdes, animaciones float, responsive

#### `Login.jsx` 👤
- **Propósito**: Permite a usuarios existentes iniciar sesión
- **Funcionalidad**:
  - Formulario con email y contraseña
  - Validación contra usuarios en localStorage
  - Manejo de errores (credenciales incorrectas)
  - Link para cambiar a registro
- **Props**: 
  - `onLogin` - callback cuando login exitoso
  - `onSwitchToRegister` - cambiar a vista registro
- **Validaciones**: Email y password requeridos

#### `Register.jsx` ✍️
- **Propósito**: Registro de nuevos usuarios con validaciones estrictas
- **Funcionalidad**:
  - Formulario completo con 5 campos
  - Validaciones en tiempo real:
    - Nombre: mínimo 3 caracteres
    - Email: formato válido (regex)
    - Teléfono: mínimo 9 dígitos
    - Contraseña: 8+ chars, mayúsculas, minúsculas, números
    - Confirmación de contraseña
  - Previene emails duplicados
  - Auto-login después de registro
- **Props**:
  - `onRegister` - callback cuando registro exitoso
  - `onSwitchToLogin` - cambiar a vista login
- **Almacenamiento**: Guarda en `localStorage.users`

### 📁 **Componentes Principales de la Aplicación**

#### `Home.jsx` 🏠
- **Propósito**: Dashboard principal del usuario autenticado
- **Funcionalidad**:
  - Header con nombre del usuario
  - Botón de cerrar sesión
  - 3 tarjetas de acceso rápido:
    - Crear Reporte
    - Asistente IA
    - Mis Reportes
  - Sección "Cómo funciona" con 4 pasos
  - Estadísticas generales
- **Props**:
  - `user` - datos del usuario actual
  - `onNavigate` - navegar a otras vistas
  - `onLogout` - cerrar sesión
- **Navegación**: Hub central de la aplicación

#### `NewReport.jsx` 📝
- **Propósito**: Formulario para crear reportes ambientales
- **Funcionalidad**:
  - Select de tipo de problema (6 opciones)
  - Textarea para descripción detallada
  - Input de ubicación
  - Upload de imagen opcional con preview
  - Botón para obtener recomendación de IA
  - Muestra respuesta de IA en tiempo real
  - Guarda reporte en localStorage
- **Props**:
  - `user` - usuario que crea el reporte
  - `onNavigate` - volver al home/reportes
  - `onGetAIRecommendation` - función para llamar IA
- **Estados**:
  - Loading mientras espera IA
  - Preview de imagen antes de subir
- **Almacenamiento**: `localStorage.reports`

#### `AIAssistant.jsx` 🤖
- **Propósito**: Chat interactivo con asistente de IA
- **Funcionalidad**:
  - Interfaz de chat con burbujas
  - Mensaje de bienvenida inicial
  - 4 preguntas rápidas predefinidas
  - Input para escribir preguntas personalizadas
  - Historial de conversación
  - Typing indicator mientras IA responde
  - Scroll automático a nuevos mensajes
- **Props**:
  - `onNavigate` - volver al home
  - `onAskAI` - función para enviar preguntas
- **Estados**:
  - Array de mensajes (role: user/assistant)
  - Loading state
- **UX**: Diferencia visual entre mensajes del usuario y la IA

#### `Reports.jsx` 📊
- **Propósito**: Dashboard de reportes del usuario
- **Funcionalidad**:
  - Estadísticas superiores (total y por tipo)
  - Filtros por categoría (Todos, Ruido, Basura, etc.)
  - Lista de reportes en cards
  - Cada card muestra:
    - Tipo y fecha
    - Ubicación
    - Descripción completa
    - Imagen (si existe)
    - Recomendación de IA
  - Estado vacío cuando no hay reportes
- **Props**:
  - `user` - para filtrar reportes del usuario
  - `onNavigate` - volver al home
- **Filtrado**: Dinámico por tipo de problema
- **Lectura**: Obtiene datos de `localStorage.reports`

### 📁 **Servicios**

#### `aiService.js` 🧠
- **Propósito**: Integración con API de OpenAI y sistema fallback
- **Funciones**:
  
  1. **`chat(message)`**
     - Envía mensaje a ChatGPT (GPT-3.5-turbo)
     - Headers con API key
     - System prompt: asistente ambiental experto
     - Max tokens: 500
     - Temperature: 0.7 (equilibrio creatividad/precisión)
     - Catch: usa fallback si falla
  
  2. **`getReportRecommendation(type, description)`**
     - Construye prompt específico para reportes
     - Llama a chat() con contexto del problema
     - Retorna recomendaciones y pasos de acción
  
  3. **`getFallbackResponse(message)`**
     - Sistema de respuestas predefinidas
     - Analiza keywords en el mensaje
     - Categorías:
       - Contaminación del agua
       - Basura/residuos
       - Ruido/acústica
       - Aire/humo/CO2
       - Consejos generales
     - Incluye información práctica (autoridades, límites legales)

- **Configuración**: 
  - Variable `OPENAI_API_KEY` para configurar
  - Funciona sin API usando fallback
  - Comentarios detallados sobre configuración

### 📁 **Archivos Principales**

#### `App.jsx` 🎯
- **Propósito**: Componente raíz, router de la aplicación
- **Funcionalidad**:
  - Manejo de estado global:
    - `currentView` - qué vista mostrar
    - `currentUser` - usuario logueado
  - useEffect para restaurar sesión
  - Renderizado condicional de vistas
  - 7 vistas posibles:
    - landing, login, register
    - home, new-report, ai-assistant, reports
  - Protección de rutas (requieren usuario)
- **Funciones helper**:
  - `handleLogin/Register` - autenticación
  - `handleLogout` - cerrar sesión
  - `handleNavigate` - cambiar vista
  - `handleGetAIRecommendation` - proxy a aiService
  - `handleAskAI` - proxy a aiService

#### `main.jsx` 🚀
- **Propósito**: Punto de entrada de React
- **Funcionalidad**:
  - Importa ReactDOM
  - Renderiza `<App />` en `#root`
  - StrictMode para desarrollo

#### `index.html` 📄
- **Propósito**: HTML base de la SPA
- **Contenido**:
  - Meta tags (viewport, charset, description)
  - Título: "🌍 Alerta Verde"
  - Div #root para React
  - Script de main.jsx

### 📁 **Archivos de Configuración**

#### `package.json` 📦
- **Dependencias**:
  - `react` - librería principal
  - `react-dom` - renderizado DOM
  - `vite` - build tool
  - `@vitejs/plugin-react` - plugin de React
- **Scripts**:
  - `npm run dev` - servidor desarrollo
  - `npm run build` - build producción
  - `npm run preview` - preview del build

#### `vite.config.js` ⚙️
- Configuración del bundler Vite
- Plugin de React con Fast Refresh

## 🔄 Flujo de Datos

### Autenticación
```
Usuario → Register/Login → localStorage → App.jsx → Home
```

### Crear Reporte
```
NewReport → aiService.getReportRecommendation() → 
OpenAI API (o fallback) → muestra recomendación →
guarda en localStorage.reports → navega a Reports
```

### Chat IA
```
AIAssistant → onAskAI() → aiService.chat() →
OpenAI API (o fallback) → muestra respuesta en burbujas
```

### Navegación
```
Landing → Login/Register → Home → 
(NewReport | AIAssistant | Reports) → Home
```

## 💾 Almacenamiento Local

### `localStorage.users`
```javascript
[
  {
    id: timestamp,
    name: "Juan Pérez",
    email: "juan@example.com",
    phone: "987654321",
    password: "Password123"
  }
]
```

### `localStorage.currentUser`
```javascript
{
  id: 1732742400000,
  name: "Juan Pérez",
  email: "juan@example.com",
  phone: "987654321"
}
```

### `localStorage.reports`
```javascript
[
  {
    id: timestamp,
    userId: 1732742400000,
    userName: "Juan Pérez",
    type: "basura",
    description: "Acumulación de basura...",
    location: "Av. Principal #123",
    image: "data:image/png;base64,...",
    aiRecommendation: "Recomendaciones de IA...",
    date: "2025-11-27T10:30:00.000Z"
  }
]
```

## 👥 Uso de la Aplicación

1. **Registro/Login:** Crea una cuenta o inicia sesión
2. **Explora:** Revisa la vista de inicio para entender el sistema
3. **Reporta:** Crea un reporte de un incidente ambiental
4. **IA:** Solicita recomendaciones de la IA
5. **Consulta:** Usa el asistente IA para preguntas generales
6. **Revisa:** Ve tus reportes y estadísticas

---

Desarrollado con 💚 para un futuro más sostenible - Bootcamp 27 de noviembre de 2025

**Alerta Verde** - Tu voz por un ambiente mejor 🌍

