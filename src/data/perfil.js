// perfil.js
// Datos generales del portafolio: autores, institución y año.
// Están separados de los componentes para poder cambiarlos sin tocar el código visual.

const perfil = {
  titulo: 'Portafolio académico',
  anio: 2026,

  // Autores del portafolio.
  // TODO: reemplazar los enlaces genéricos por los perfiles reales de cada uno.
  autores: [
    {
      nombre: 'Luis Quiñones',
      github: 'https://github.com/',
      linkedin: 'https://www.linkedin.com/',
    },
    {
      nombre: 'Carlos Valencia',
      github: 'https://github.com/',
      linkedin: 'https://www.linkedin.com/',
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
