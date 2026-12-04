# Portafolio Personal con React e IA

Proyecto final de la asignatura **Desarrollo de Apps asistido con IA**
Institución Universitaria Antonio José Camacho

## Autores

| Nombre | Rol principal |
|---|---|
| Luis Jiménez | Presentación y Biografía, Stack tecnológico, Chat con IA y formulario |
| Carlos Camacho | Propuesta de valor, Listado de proyectos y Detalle (sidebar) |

> Ajusten la tabla si la distribución real del trabajo cambió.

---

## Descripción del proyecto

Aplicación web de **portafolio personal** desarrollada con **React** que permite presentar el perfil profesional de los autores, explorar un listado de proyectos con paginación y filtros, conocer el stack tecnológico y la experiencia laboral, conversar con un asistente de inteligencia artificial y enviar un formulario de contacto.

El proyecto aplica conceptos de JavaScript (funciones, estructuras de datos, eventos y promesas), conceptos básicos de React (componentes, props, `useState`, `useEffect`, `useContext`) y de IA aplicada al desarrollo de software (prompt engineering, token optimization y conexión con una API de modelos de lenguaje).

**Enlace al repositorio:** `https://github.com/<usuario>/<repositorio>`
**Demo desplegada (opcional):** `https://<tu-demo>.vercel.app`

---

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React 18 | Construcción de la interfaz con componentes |
| Vite | Entorno de desarrollo y empaquetado |
| React Router DOM | Navegación entre las vistas |
| Context API (`useContext`) | Estado global compartido |
| CSS (variables CSS) | Estilos y línea de diseño |
| API de IA (`<Gemini / Groq / OpenRouter>`) | Chat con modelo de lenguaje |
| Git y GitHub | Control de versiones y trabajo colaborativo |

---

## Vistas y funcionalidades

### 1. Presentación y Biografía (`/`)
- Banner de presentación con imagen y descripción del perfil.
- Navbar para acceder a las demás secciones y header.
- Sección de biografía con mínimo 3 elementos.
- Mínimo 2 redes sociales.
- 2 botones de *call to action*: **Ver proyectos** y **Contacto**.
- Footer con información de resumen.

### 2. Proyectos (`/proyectos`)
- Carga inicial de los primeros 10 proyectos, con **paginación** de 10 elementos por página.
- Cada proyecto se muestra como tarjeta con 5 atributos.
- Botón **Ver detalle** que abre un **sidebar** con los 8 atributos del proyecto.
- **Filtros** por 2 atributos: un selector (`<select>`) y un campo de libre elección, con botones **Filtrar** y **Limpiar filtros**.
- Los datos se cargan de forma asíncrona (Promesas y `useEffect`).

### 3. Stack tecnológico y estudios (`/stack`)
- Tarjetas con las tecnologías usadas e imágenes.
- Lista de herramientas de IA utilizadas.
- Timeline con experiencias laborales.

### 4. Chat y contacto (`/chat`)
- **Chat con IA:** envío y recepción de mensajes con un modelo de IA vía API, con historial de conversación almacenado.
- **Formulario de contacto** con las siguientes validaciones:
  - Nombre y apellidos: solo letras, máximo 20 caracteres.
  - Correo: validación de formato de email.
  - Teléfono: solo números.
  - Descripción del proyecto: área de texto.
  - Todos los campos son obligatorios.
  - Mensaje de confirmación al enviar correctamente.

### 5. Propuesta de valor (`/propuesta-de-valor`)
- Sección principal con carrusel de información.
- Sección secundaria.
- Footer.

---

## Estructura del proyecto

```
portafolio/
├── public/
├── src/
│   ├── components/      # Navbar, Footer, ProjectCard, Sidebar, Carousel, Timeline, ChatBox, ContactForm
│   ├── pages/           # Home, Projects, Stack, Chat, ValueProposition
│   ├── context/         # AppContext.jsx (estado global)
│   ├── data/            # projects.json, stack.json, experience.json
│   ├── services/        # aiService.js (conexión con la API de IA)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Descripción de los módulos

| Módulo | Responsabilidad |
|---|---|
| `components/` | Componentes reutilizables que reciben datos mediante **props**. |
| `pages/` | Una página por cada vista del sistema, asociada a una ruta. |
| `context/AppContext.jsx` | Estado global con `useContext`: historial del chat, proyecto seleccionado y datos compartidos entre vistas. |
| `data/` | Datos simulados en formato JSON (proyectos, stack y experiencia). |
| `services/aiService.js` | Función asíncrona que consume la API del modelo de IA. |

---

## Instalación y ejecución

### Requisitos previos
- Node.js 18 o superior
- npm
- Una API key de un proveedor de IA (por ejemplo Gemini, Groq u OpenRouter)

### Pasos

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/<usuario>/<repositorio>.git
   cd <repositorio>
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Configurar las variables de entorno. Copiar el archivo de ejemplo y completar la clave:
   ```bash
   cp .env.example .env
   ```
   Contenido del archivo `.env`:
   ```
   VITE_AI_KEY=tu_api_key_aqui
   ```
   > El archivo `.env` está incluido en `.gitignore`. **Nunca se debe subir la API key al repositorio.**

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:5173`.

5. Generar la versión de producción (opcional):
   ```bash
   npm run build
   ```

---

## Integración con IA

### Conexión con la API
El archivo `src/services/aiService.js` realiza una petición `fetch` asíncrona al proveedor de IA y devuelve la respuesta del modelo. La llave se lee desde `import.meta.env.VITE_AI_KEY`.

### Prompt engineering
Se define un *system prompt* que asigna al asistente el rol de ayudante del portafolio: quiénes son los autores, qué servicios ofrecen y el tono de respuesta (profesional y cercano). Esto mantiene las respuestas enfocadas en el contexto del proyecto.

### Token optimization
Para reducir el consumo de tokens se aplican estas estrategias:
- Límite de `max_tokens` en cada respuesta.
- Envío únicamente de los **últimos N mensajes** del historial.
- System prompt corto y preciso.

### Historial de conversación
Los mensajes se guardan en el estado global (`AppContext`) para conservar la conversación al navegar entre vistas.

---

## Conceptos aplicados

| Área | Concepto | Dónde se aplica |
|---|---|---|
| JavaScript | Funciones | Utilidades de filtrado, paginación y validación |
| JavaScript | Arreglos y objetos | Lista de proyectos, stack, experiencia |
| JavaScript | Eventos | Formularios, botones, filtros, chat |
| JavaScript | Promesas / async-await | Carga de proyectos y llamadas a la API de IA |
| React | Componentes y props | Tarjetas, sidebar, timeline, carrusel |
| React | `useState` | Página actual, filtros, campos del formulario, mensajes |
| React | `useEffect` | Carga inicial de datos |
| React | `useContext` | Estado global (`AppContext`) |
| IA | Prompt engineering, token optimization, API | Vista de chat |

---

## Línea de diseño

- **Paleta de colores:** `<color primario>`, `<color secundario>`, `<color de acento>`, `<color de fondo>`
- **Tipografías:** `<fuente de títulos>` y `<fuente de texto>` (Google Fonts)
- **Estilo:** `<minimalista / oscuro / moderno>`
- **Diseño responsive:** adaptado a escritorio, tableta y móvil.

---

## Capturas de pantalla

| Vista | Captura |
|---|---|
| Presentación y Biografía | `![Home](./docs/home.png)` |
| Proyectos | `![Proyectos](./docs/proyectos.png)` |
| Stack tecnológico | `![Stack](./docs/stack.png)` |
| Chat y contacto | `![Chat](./docs/chat.png)` |
| Propuesta de valor | `![Propuesta](./docs/propuesta.png)` |

> Creen la carpeta `docs/` y guarden ahí las imágenes.

---

## Flujo de trabajo con Git

- `main`: versión estable.
- `dev`: integración del trabajo de ambos.
- `feature/*`: una rama por vista o funcionalidad (por ejemplo `feature/home`, `feature/projects`).
- Los cambios se integran a `dev` mediante *Pull Request*.

---

## Herramientas de IA utilizadas en el desarrollo

- `<Claude>`: apoyo en planeación, estructura y código.
- `<Otra herramienta>`: `<para qué se usó>`.

---

## Autores

- **Luis Jiménez** — [GitHub](https://github.com/luisxxx1)
- **Carlos Camacho** — [GitHub](https://github.com/cardancam)

Institución Universitaria Antonio José Camacho — 2026