// perfil.js
// Todos los datos del perfil del equipo: textos, imagen, biografía y redes sociales.
// Están separados de los componentes para poder editarlos sin tocar el código visual.

// TODO: escribir el nombre de la carrera. Se usa en varios textos de abajo
// y también en la sección "Estudios" de stack.js (por eso se exporta).
export const carrera = '[CARRERA]'

const perfil = {
  titulo: 'Portafolio académico',
  anio: 2026,

  // Banner de la página de inicio.
  tituloBanner: 'Portafolio Luis Quiñones & Carlos Valencia',
  lema: 'Estudiantes de la UNIAJC · Desarrollo de software e inteligencia artificial',

  // Sección de perfil: imagen y descripción del equipo.
  // La imagen está en la carpeta /public, por eso la ruta empieza con "/".
  // TODO: reemplazar el placeholder por una foto real del equipo.
  equipo: {
    imagen: '/img/perfil-equipo.svg',
    imagenAlt: 'Ilustración provisional del equipo: Luis Quiñones y Carlos Valencia',
    descripcion: `Somos dos estudiantes de ${carrera} en la UNIAJC que combinamos el estudio con el trabajo en la industria. En este portafolio reunimos nuestros proyectos, las tecnologías que usamos y nuestra propuesta de proyecto final, que incluye un chat con inteligencia artificial.`,
  },

  // Botones de llamada a la acción (call to action) del inicio.
  // "ruta" es la página a la que lleva cada botón.
  acciones: [
    { texto: 'Ver proyectos', ruta: '/proyectos', variante: 'primario' },
    { texto: 'Contáctanos', ruta: '/chat', variante: 'secundario' },
  ],

  // Sección de biografía: cada elemento se muestra como una tarjeta (BioCard).
  biografia: [
    {
      id: 'luis',
      icono: '👨‍💻',
      titulo: 'Luis Quiñones',
      texto:
        'Trabaja como analista de sistemas en Claro y es fundador de SnakeDev, una startup que desarrolla software a la medida para negocios.',
    },
    {
      id: 'carlos',
      icono: '💼',
      titulo: 'Carlos Valencia',
      texto: 'Trabaja en Carvajal.',
    },
    {
      id: 'formacion',
      icono: '🎓',
      titulo: 'Formación',
      texto: `Estudiantes de ${carrera} en la UNIAJC.`,
    },
    {
      id: 'metas',
      icono: '🚀',
      titulo: 'Metas',
      texto: 'Crecer como desarrolladores full stack (Java/Spring Boot + React + IA).',
    },
  ],

  // Autores y sus redes sociales.
  // "red" debe ser una de las que conoce SocialLink.jsx: 'github' o 'linkedin'.
  // TODO: cambiar cada "#" por la URL real del perfil.
  autores: [
    {
      nombre: 'Luis Quiñones',
      redes: [
        { red: 'github', url: '#' },
        { red: 'linkedin', url: '#' },
      ],
    },
    {
      nombre: 'Carlos Valencia',
      redes: [
        { red: 'github', url: '#' },
        { red: 'linkedin', url: '#' },
      ],
    },
  ],

  // Institución a la que pertenecemos.
  institucion: {
    sigla: 'UNIAJC',
    nombre: 'Institución Universitaria Antonio José Camacho',
    sitioWeb: 'https://www.uniajc.edu.co',
  },
}

export default perfil
