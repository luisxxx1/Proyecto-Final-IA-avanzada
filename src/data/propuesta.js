// propuesta.js
// Datos de la página Propuesta: diapositivas del carrusel y tarjetas de servicios.
// Están separados de los componentes para poder editarlos sin tocar el código visual.

// ---------- Carrusel: lo que aportamos ----------
export const diapositivas = [
  {
    id: 'backend',
    icono: '⚙️',
    titulo: 'Backend robusto con Spring Boot',
    texto:
      'Construimos APIs REST en Java con Spring Boot: seguras, organizadas en capas y conectadas a bases de datos como PostgreSQL y MySQL.',
  },
  {
    id: 'frontend',
    icono: '⚛️',
    titulo: 'Frontends modernos con React',
    texto:
      'Creamos interfaces rápidas y responsive con componentes reutilizables, hooks y navegación sin recargar la página, como este portafolio.',
  },
  {
    id: 'ia',
    icono: '🤖',
    titulo: 'Integración de IA',
    texto:
      'Conectamos modelos de lenguaje como Gemini a tus aplicaciones, cuidando el prompt engineering y el consumo de tokens para controlar costos.',
  },
  {
    id: 'snakedev',
    icono: '🐍',
    titulo: 'SnakeDev: software a la medida para negocios',
    texto:
      'A través de SnakeDev, la startup fundada por Luis, desarrollamos soluciones adaptadas a las necesidades reales de cada negocio.',
  },
]

// ---------- Sección secundaria: servicios ----------
export const servicios = [
  {
    id: 'web',
    icono: '🌐',
    titulo: 'Desarrollo web',
    texto: 'Sitios y aplicaciones web con React, pensados para verse bien en computador, tableta y celular.',
  },
  {
    id: 'apis',
    icono: '🔗',
    titulo: 'APIs y microservicios',
    texto: 'Servicios con Spring Boot que separan la lógica del negocio y se comunican con otras aplicaciones.',
  },
  {
    id: 'automatizacion',
    icono: '✨',
    titulo: 'Automatización con IA',
    texto: 'Asistentes y flujos con inteligencia artificial que responden preguntas y ahorran tareas repetitivas.',
  },
]
