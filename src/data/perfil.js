// perfil.js
// Todos los datos del perfil del equipo: textos, imagen, biografía y redes sociales.
// Están separados de los componentes para poder editarlos sin tocar el código visual.

// Nombre de la carrera. Se usa en varios textos de abajo
// y también en la sección "Estudios" de stack.js (por eso se exporta).
export const carrera = 'Tecnologia en Sistemas de Información'

const perfil = {
  titulo: 'Portafolio académico',
  anio: 2026,

  // Banner de la página de inicio.
  tituloBanner: 'Portafolio Luis Jimenez & Carlos Camacho',
  lema: 'Estudiantes de la UNIAJC · Desarrollo de software e inteligencia artificial',

  // Sección de perfil: imagen y descripción del equipo.
  // La imagen está en la carpeta /public, por eso la ruta empieza con "/".
  // TODO: reemplazar el placeholder por una foto real del equipo.
  equipo: {
    imagen: '/img/perfil-equipo.svg',
    imagenAlt: 'Ilustración provisional del equipo: Luis Jimenez y Carlos Camacho',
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
      titulo: 'Luis Jimenez',
      texto:
        'Trabaja como analista de sistemas en Claro y es fundador de SnakeDev, una startup que desarrolla software a la medida para negocios.',
    },
    {
      id: 'carlos',
      icono: '💼',
      titulo: 'Carlos Camacho',
      texto: 'Trabaja como analista de sistemas nivel 2 en Carvajal donde aporta sus conocimientos de desarrollo para mejorar los procesos de la operación.',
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
      nombre: 'Luis Jimenez',
      redes: [
        { red: 'github', url: 'https://github.com/luisxxx1' },
        { red: 'linkedin', url: 'https://www.linkedin.com/in/luis-fernando-jim%C3%A9nez-qui%C3%B1ones-6966b6326/' },
      ],
    },
    {
      nombre: 'Carlos Camacho',
      redes: [
        { red: 'github', url: 'https://github.com/cardancam' },
        { red: 'linkedin', url: 'https://www.linkedin.com/in/carlos-camacho-1ab108353/' },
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
