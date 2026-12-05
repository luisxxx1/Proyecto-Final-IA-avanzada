// SocialLink.jsx
// Enlace a una red social con su ícono. Se usa en la página de inicio y en el Footer.
// Los íconos son SVG escritos aquí mismo para no instalar ninguna librería de íconos.

// Datos de cada red: nombre visible, tamaño del dibujo (viewBox) y trazo del ícono (path).
// Para agregar otra red se añade una entrada aquí y se usa su clave en perfil.js.
const redes = {
  github: {
    etiqueta: 'GitHub',
    viewBox: '0 0 16 16',
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z',
  },
  linkedin: {
    etiqueta: 'LinkedIn',
    viewBox: '0 0 24 24',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
}

// Props:
// - red:      clave de la red ('github' o 'linkedin'); elige el ícono y el nombre.
// - url:      dirección del perfil.
// - persona:  dueño del perfil; se usa en el texto para lectores de pantalla.
// - compacto: (opcional) versión sin borde, más pequeña, para el Footer.
export default function SocialLink({ red, url, persona, compacto = false }) {
  // Prop "red": buscamos los datos de esa red. Si no existe, no dibujamos nada.
  const datos = redes[red]
  if (!datos) {
    return null
  }

  // Prop "url": solo abrimos otra pestaña si es un enlace real (los "#" de prueba no).
  const esExterno = url.startsWith('http')

  // Prop "compacto": agrega una clase extra que cambia el estilo.
  const clases = compacto ? 'social-link social-link--compacto' : 'social-link'

  return (
    <a
      className={clases}
      href={url}
      target={esExterno ? '_blank' : undefined}
      rel={esExterno ? 'noopener noreferrer' : undefined}
      // Prop "persona": el lector de pantalla dirá, por ejemplo, "GitHub de Luis Quiñones".
      aria-label={`${datos.etiqueta} de ${persona}`}
    >
      {/* currentColor: el ícono toma el mismo color del texto, también en tema oscuro */}
      <svg className="social-link__icono" viewBox={datos.viewBox} aria-hidden="true">
        <path d={datos.path} fill="currentColor" />
      </svg>
      <span>{datos.etiqueta}</span>
    </a>
  )
}
