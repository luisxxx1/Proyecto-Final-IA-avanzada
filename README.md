# Portafolio Personal con React e IA

Proyecto final de la asignatura **Desarrollo de Apps asistido con IA**
Institución Universitaria Antonio José Camacho (UNIAJC) — 2026

---

## Descripción

Aplicación web de **portafolio académico** hecha con **React + Vite**. Presenta al equipo, muestra un listado de proyectos con filtros, paginación y detalle, el stack tecnológico con la experiencia laboral, un **chat con inteligencia artificial** (API de Google Gemini) con formulario de contacto, y una página de **propuesta de valor** con un carrusel hecho a mano.

El proyecto aplica:

- **JavaScript:** funciones, arreglos y objetos, eventos, Promesas y `async/await`, expresiones regulares.
- **React:** componentes, props, `useState`, `useEffect`, `useContext`, React Router.
- **IA aplicada:** conexión con la API de un modelo de lenguaje, *prompt engineering* y optimización de tokens.

---

## Integrantes

| Nombre | GitHub |
|---|---|
| Luis Jimenez | [luisxxx1](https://github.com/luisxxx1) |
| Carlos Camacho | [cardancam](https://github.com/cardancam) |

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz construida con componentes y hooks |
| Vite 8 | Servidor de desarrollo y compilación |
| React Router DOM 7 | Navegación entre las 5 vistas sin recargar la página |
| Context API (`useContext`) | Estado global: historial del chat y tema claro/oscuro |
| CSS propio (variables CSS) | Estilos, tema claro/oscuro y diseño responsive, sin librerías |
| API de Google Gemini | Modelo de lenguaje del chat (plan gratuito) |
| oxlint | Revisión de errores comunes en el código |
| Git y GitHub | Control de versiones y trabajo en ramas |

---

## Instalación y ejecución

### Requisitos

- Node.js 20 o superior y npm.
- Una API key gratuita de Google Gemini: <https://aistudio.google.com/app/apikey>

### Pasos

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/luisxxx1/Proyecto-Final-IA-avanzada.git
   cd Proyecto-Final-IA-avanzada
   ```

2. Instalar las dependencias:
   ```bash
   npm install
   ```

3. Configurar las variables de entorno. Copiar el archivo de ejemplo y escribir la clave:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_GEMINI_API_KEY=tu_api_key
   VITE_GEMINI_MODEL=gemini-3.5-flash-lite
   ```
   > El archivo `.env` está en `.gitignore`: **la API key nunca se sube a GitHub.**
   > En Vite solo las variables que empiezan con `VITE_` llegan al navegador.

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación queda en `http://localhost:5173`.

### Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión compilada |
| `npm run lint` | Revisa el código con oxlint |

---

## Estructura de carpetas

```
Proyecto-Final-IA-avanzada/
├── public/
│   ├── favicon.svg
│   └── img/perfil-equipo.svg      # Imagen del perfil (provisional)
├── src/
│   ├── components/                # Piezas reutilizables que reciben datos por props
│   │   ├── BioCard.jsx            # Tarjeta con icono, título y texto (biografía y servicios)
│   │   ├── BotonAccion.jsx        # Botón de llamada a la acción (Link de React Router)
│   │   ├── Carrusel.jsx           # Carrusel automático con flechas e indicadores
│   │   ├── ChatBox.jsx            # Chat con la IA
│   │   ├── ContactForm.jsx        # Formulario de contacto con validaciones
│   │   ├── Filtros.jsx            # Filtro por categoría (select) y por tecnología (texto)
│   │   ├── Footer.jsx             # Pie de página común a todas las vistas
│   │   ├── Header.jsx             # Título de cada página (o banner en el inicio)
│   │   ├── Navbar.jsx             # Menú de navegación y botón de tema
│   │   ├── Paginacion.jsx         # Botones Anterior / números / Siguiente
│   │   ├── PerfilEquipo.jsx       # Imagen y descripción del equipo
│   │   ├── ProjectCard.jsx        # Tarjeta de proyecto (5 atributos)
│   │   ├── Sidebar.jsx            # Panel lateral con el detalle (8 atributos)
│   │   ├── SocialLink.jsx         # Enlace a GitHub o LinkedIn con su ícono
│   │   ├── TechCard.jsx           # Tarjeta de tecnología o herramienta de IA con logo
│   │   └── Timeline.jsx           # Línea de tiempo de experiencia laboral
│   ├── context/
│   │   └── PortfolioContext.jsx   # Estado global (useContext): chat y tema
│   ├── data/                      # Datos separados del código visual
│   │   ├── perfil.js              # Textos del inicio, biografía, redes e institución
│   │   ├── propuesta.js           # Diapositivas del carrusel y servicios
│   │   ├── proyectos.js           # 22 proyectos con 8 atributos cada uno
│   │   └── stack.js               # Tecnologías, herramientas de IA, estudios y experiencia
│   ├── pages/                     # Una página por ruta
│   │   ├── Home.jsx               # /
│   │   ├── Proyectos.jsx          # /proyectos
│   │   ├── Stack.jsx              # /stack
│   │   ├── Chat.jsx               # /chat
│   │   └── Propuesta.jsx          # /propuesta
│   ├── services/                  # Comunicación con "servidores"
│   │   ├── iaService.js           # Llamada a la API de Gemini
│   │   └── proyectosService.js    # API simulada de proyectos (Promesa)
│   ├── styles/global.css          # Todos los estilos, organizados por secciones
│   ├── App.jsx                    # Esqueleto: Navbar + rutas + Footer
│   └── main.jsx                   # Punto de entrada: Router y Provider
├── .env.example                   # Plantilla de variables de entorno (sin clave)
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## Vistas y módulos

### 1. Presentación y biografía — `/` (`Home.jsx`)
- **Banner** de presentación (`Header` con la prop `destacado`).
- **Navbar** con las 5 vistas y botón de tema claro/oscuro.
- **Perfil** con imagen y descripción del equipo (`PerfilEquipo`).
- **2 botones de acción:** *Ver proyectos* y *Contáctanos* (`BotonAccion`).
- **Biografía** con 4 tarjetas (`BioCard`).
- **Redes sociales:** GitHub y LinkedIn de cada integrante (`SocialLink`).
- Todos los textos vienen de `data/perfil.js`.

### 2. Proyectos — `/proyectos` (`Proyectos.jsx`)
- Los proyectos llegan de `proyectosService.js`, que devuelve una **Promesa** con 500 ms de espera para simular una API. Mientras tanto se muestra *Cargando...*.
- **10 proyectos por página** con paginación (`slice`).
- Cada `ProjectCard` muestra **5 atributos:** nombre, descripción, tecnología, categoría y año.
- *Ver detalle* abre el `Sidebar` con los **8 atributos:** id, nombre, descripción, tecnología, categoría, año, autor y repositorio. Usa la etiqueta `<dialog>`, que se cierra con Escape, con la ✕ o con un clic fuera.
- **Filtros:** un `<select>` de categoría y un campo libre de tecnología, con botones **Filtrar** y **Limpiar filtros** (`Filtros.jsx`). Los filtros solo se aplican al pulsar *Filtrar*.

### 3. Stack tecnológico y estudios — `/stack` (`Stack.jsx`)
- **8 tecnologías** con logo (`TechCard`, logos de Devicon).
- **2 herramientas de IA:** Claude (asistente de desarrollo) y Gemini (IA del chat).
- **Estudios:** institución, carrera y semestre.
- **Timeline** con 3 experiencias: Carlos en Carvajal, y Luis en Claro y en SnakeDev.

### 4. Chat y contacto — `/chat` (`Chat.jsx`)
- **ChatBox:** lista de mensajes del usuario y de la IA, campo de texto, botón *Enviar* (o tecla Enter), indicador *Escribiendo...*, errores con `try/catch` y botón *Limpiar chat*.
- **ContactForm:** nombre, apellidos, correo, teléfono y descripción del proyecto.
  - Nombre y apellidos: solo letras (incluye tildes y ñ), máximo 20 caracteres.
  - Correo: formato válido con expresión regular.
  - Teléfono: solo números; las letras se borran mientras se escribe.
  - Todos los campos son obligatorios y el error aparece debajo de cada uno.
  - Si todo es válido: mensaje de confirmación y formulario limpio.

### 5. Propuesta de valor — `/propuesta` (`Propuesta.jsx`)
- **Sección principal:** `Carrusel` hecho a mano con 4 diapositivas (Spring Boot, React, IA y SnakeDev). Avanza solo cada 5 segundos, tiene flechas anterior/siguiente e indicadores, y se pausa al pasar el mouse o el foco del teclado.
- **Sección secundaria:** 3 tarjetas de servicios: desarrollo web, APIs y microservicios, automatización con IA.
- **Footer** común a todo el sitio.

---

## Dónde se usa cada hook

### `useState` — estado local de un componente

| Archivo | Qué guarda |
|---|---|
| `Proyectos.jsx` | Proyectos cargados, estado *cargando*, error, filtros del formulario, filtros aplicados, página actual y proyecto seleccionado |
| `ChatBox.jsx` | Texto que se escribe, si la IA está *escribiendo* y el mensaje de error |
| `ContactForm.jsx` | Valores de los campos, errores de validación y si se envió con éxito |
| `Carrusel.jsx` | Índice de la diapositiva visible y si está en pausa |
| `PortfolioContext.jsx` | Historial del chat y tema (estado global compartido) |

### `useEffect` — efectos secundarios y ciclo de vida

| Archivo | Para qué |
|---|---|
| `Proyectos.jsx` | Carga los proyectos una sola vez al entrar (`[]`). La limpieza evita guardar datos si el usuario ya salió de la página. |
| `Carrusel.jsx` | Crea el `setInterval` del avance automático. La función de limpieza llama a `clearInterval` al desmontar el componente o antes de reiniciar el temporizador; sin ella el intervalo seguiría corriendo fuera de la página y se acumularían varios. |
| `PortfolioContext.jsx` | Aplica el tema al `<html>` y guarda el tema y el historial del chat en `localStorage` cada vez que cambian. |
| `ChatBox.jsx` | Hace scroll hasta el último mensaje cuando llega uno nuevo. |
| `Sidebar.jsx` | Abre el `<dialog>` en modo modal cuando aparece el panel. |

### `useContext` — estado global

`PortfolioContext.jsx` crea el contexto y el hook `usePortfolio()`, que usa `useContext` por dentro. `main.jsx` envuelve la app con `<PortfolioProvider>`.

| Quién lo usa | Qué lee |
|---|---|
| `Navbar.jsx` | `tema` y `alternarTema` para el botón claro/oscuro |
| `ChatBox.jsx` | `historialChat`, `agregarMensaje` y `limpiarChat` |

Como el historial vive en el contexto y no dentro de la página Chat, **no se pierde al cambiar de vista**; y como también se guarda en `localStorage`, **tampoco se pierde al recargar**.

> También se usa `useRef` en `Sidebar.jsx` (referencia al `<dialog>`) y en `ChatBox.jsx` (referencia al final de la lista de mensajes).

---

## Conexión con la IA

Archivo: `src/services/iaService.js`

1. `ChatBox` agrega la pregunta al historial y llama a `enviarMensajeIA(historial)`.
2. La función lee la clave y el modelo con `import.meta.env.VITE_GEMINI_API_KEY` y `VITE_GEMINI_MODEL`. Por defecto usa `gemini-3.5-flash-lite`, que es estable y tiene plan gratuito.
3. Convierte los mensajes al formato de Gemini: el rol `usuario` pasa a `user` y el rol `ia` a `model`.
4. Hace un `fetch` `POST` a:
   ```
   https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent
   ```
   con la clave en el encabezado `x-goog-api-key` y no en la URL, para que no quede en historiales ni en registros.
5. Lee el texto en `candidates[0].content.parts[].text` y lo devuelve.
6. Si la respuesta no es correcta lanza un error con un mensaje en español: límite gratuito alcanzado (429), clave o modelo inválidos (400/403) o respuesta vacía. `ChatBox` lo atrapa con `try/catch` y lo muestra en pantalla.

> **Nota de seguridad:** en una app solo de frontend la clave viaja al navegador. Para un proyecto académico con plan gratuito es aceptable; en producción la llamada debería pasar por un backend propio que guarde la clave.

### Prompt engineering

Se envía un **mensaje de sistema** (`systemInstruction`) separado de la conversación, así el usuario no puede borrarlo desde el chat:

> Eres el asistente del portafolio de Luis Jimenez y Carlos Camacho, estudiantes de la UNIAJC. Luis es analista de sistemas en Claro y fundó SnakeDev, una startup de tecnología que crea soluciones de software a la medida para negocios. Carlos trabaja en Carvajal. Respondes en español, breve (máximo 3 frases), solo sobre sus proyectos, habilidades, experiencia y cómo contactarlos.

Este mensaje define:
- **Rol:** asistente del portafolio.
- **Contexto:** quiénes son los integrantes y dónde trabajan.
- **Formato:** español y máximo 3 frases.
- **Límites:** solo habla de proyectos, habilidades, experiencia y contacto.

### Optimización de tokens

Cada token enviado o recibido cuenta para el límite del plan gratuito, por eso se controlan los dos lados:

| Técnica | Cómo | Por qué |
|---|---|---|
| Historial recortado | Solo se envían los **últimos 6 mensajes** (`slice(-6)`) | La IA conserva el hilo de la conversación y cada petición pesa casi lo mismo aunque el chat sea largo |
| Respuesta limitada | `maxOutputTokens: 200` | Corta la respuesta en unas 150 palabras; refuerza el "máximo 3 frases" del prompt |
| Razonamiento mínimo | `thinkingLevel: 'MINIMAL'` en modelos *flash-lite* | Los modelos Gemini 3 "piensan" antes de responder y esos tokens cuentan dentro del límite de 200 |
| Prompt corto | Mensaje de sistema de 4 frases | Se envía en cada petición, así que un prompt corto ahorra tokens siempre |

---

## Diseño

- **Paleta:** azul primario (`#1d4ed8` en tema claro, `#60a5fa` en oscuro) sobre fondos gris claro o azul noche.
- **Tipografía:** fuentes del sistema (`system-ui`, Segoe UI, Roboto).
- **Tema claro/oscuro:** respeta la preferencia del sistema operativo y recuerda la elección del usuario.
- **Responsive:** adaptado a escritorio, tableta y celular.
- **Accesibilidad:** etiquetas en todos los campos, foco visible, `aria-*` en carrusel, chat y formularios, y animaciones reducidas si el sistema lo pide.

---

## Flujo de trabajo con Git

- `main`: versión estable e integrada.
- Una rama por persona o vista (por ejemplo `luis`, `vista-chat`). Al terminar una vista se trae lo último de `main`, se resuelven conflictos, se verifica `npm run build` y se integra en `main`.

---

## Herramientas de IA utilizadas en el desarrollo

- **Claude:** asistente de programación para organizar la estructura, escribir y revisar componentes, comentar el código y encontrar errores.
- **Google Gemini:** modelo de lenguaje que responde en el chat del portafolio.
