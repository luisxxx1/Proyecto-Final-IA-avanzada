// stack.js
// Datos de la página Stack: tecnologías, herramientas de IA, estudios y experiencia laboral.
// Están separados de los componentes para poder editarlos sin tocar el código visual.

import perfil, { carrera } from './perfil.js'

// Los logos vienen de Devicon, una colección pública de íconos servida por la CDN jsDelivr.
// Fijamos la versión (2.17.0) para que los logos no cambien solos si Devicon se actualiza.
const DEVICON = 'https://cdn.jsdelivr.net/npm/devicon@2.17.0/icons'

// ---------- Stack implementado ----------
// Cada tecnología se muestra como una tarjeta (TechCard).
export const tecnologias = [
  {
    id: 'java',
    nombre: 'Java',
    logo: `${DEVICON}/java/java-original.svg`,
    descripcion:
      'Lenguaje principal de nuestros proyectos de backend: orientado a objetos y muy usado en empresas.',
  },
  {
    id: 'spring-boot',
    nombre: 'Spring Boot',
    logo: `${DEVICON}/spring/spring-original.svg`,
    descripcion: 'Framework de Java con el que construimos APIs REST y servicios de backend.',
  },
  {
    id: 'react',
    nombre: 'React',
    logo: `${DEVICON}/react/react-original.svg`,
    descripcion: 'Biblioteca con la que construimos este portafolio, usando componentes, props y hooks.',
  },
  {
    id: 'javascript',
    nombre: 'JavaScript',
    logo: `${DEVICON}/javascript/javascript-original.svg`,
    descripcion: 'Lenguaje de la web: lo usamos para la lógica del frontend y en servicios con Node.js.',
  },
  {
    id: 'css',
    nombre: 'CSS',
    logo: `${DEVICON}/css3/css3-original.svg`,
    descripcion:
      'Estilos propios del portafolio, sin librerías: variables, tema claro/oscuro y diseño responsive.',
  },
  {
    id: 'git',
    nombre: 'Git',
    logo: `${DEVICON}/git/git-original.svg`,
    descripcion:
      'Control de versiones: cada uno trabaja en su rama y unimos los cambios en main a través de GitHub.',
  },
  {
    id: 'postgresql',
    nombre: 'PostgreSQL',
    logo: `${DEVICON}/postgresql/postgresql-original.svg`,
    descripcion: 'Base de datos relacional para proyectos que necesitan consultas y modelos más complejos.',
  },
  {
    id: 'mysql',
    nombre: 'MySQL',
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    descripcion: 'Base de datos relacional que usamos en proyectos académicos y aplicaciones web.',
  },
]

// ---------- Herramientas de IA utilizadas ----------
// Devicon no tiene logos de IA, así que estos vienen de Simple Icons (otra CDN pública de logos).
// "etiqueta" resume para qué usamos cada herramienta.
export const herramientasIA = [
  {
    id: 'claude',
    nombre: 'Claude',
    etiqueta: 'Asistente de desarrollo',
    logo: 'https://cdn.simpleicons.org/claude',
    descripcion:
      'Lo usamos como asistente de programación mientras construimos el portafolio: nos ayudó a organizar la estructura del proyecto, escribir y revisar componentes de React, comentar el código y encontrar errores.',
  },
  {
    id: 'gemini',
    nombre: 'Gemini',
    etiqueta: 'IA del chat',
    logo: 'https://cdn.simpleicons.org/googlegemini',
    descripcion:
      'Es la inteligencia artificial que responde en la página Chat: el portafolio le envía las preguntas de los visitantes y muestra sus respuestas sobre nosotros y nuestros proyectos.',
  },
]

// ---------- Estudios ----------
// La institución sale de perfil.js y la carrera también (se escribe una sola vez allá).
export const estudios = {
  institucion: `${perfil.institucion.nombre} (${perfil.institucion.sigla})`,
  carrera,
  semestre: '7',
}

// ---------- Experiencia laboral (timeline) ----------
// Se muestran en el mismo orden de este arreglo.
export const experiencias = [
  {
    id: 'carlos-carvajal',
    persona: 'Carlos Camacho',
    cargo: 'Analista de sistemas',
    empresa: 'Carvajal',
    periodo: '2023 – Actualidad',
    descripcion:
      'Inició como técnico en sistemas de nivel 1 en impresión y luego ascendió a analista de sistemas en Carvajal. Se desempeña como soporte de nivel 2: gestiona el inventario y los suministros de impresión, y administra los tickets atendidos por los técnicos de nivel 1.',
  },
  {
    id: 'luis-claro',
    persona: 'Luis Jimenez',
    cargo: 'Analista de sistemas',
    empresa: 'Claro',
    periodo: '2026 – Actualidad',
    descripcion: 'Trabaja como analista de sistemas en Claro, empresa de telecomunicaciones.',
  },
  {
    id: 'luis-snakedev',
    persona: 'Luis Jimenez',
    cargo: 'Fundador',
    empresa: 'SnakeDev',
    periodo: '2025 – Actualidad',
    descripcion:
      'Fundó SnakeDev, una startup que desarrolla soluciones de software a la medida, adaptadas a las necesidades de cada negocio.',
  },
]
