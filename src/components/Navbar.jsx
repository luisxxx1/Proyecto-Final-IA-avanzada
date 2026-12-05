// Navbar.jsx
// Barra de navegación superior: enlaces a las 5 vistas y botón para cambiar el tema.
// Aparece en todas las páginas porque está fuera de <Routes> en App.jsx.

import { Link, NavLink } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext.jsx'

// Enlaces en un arreglo: para agregar una vista nueva basta con añadir una línea.
const enlaces = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/proyectos', texto: 'Proyectos' },
  { ruta: '/stack', texto: 'Stack' },
  { ruta: '/chat', texto: 'Chat' },
  { ruta: '/propuesta', texto: 'Propuesta' },
]

export default function Navbar() {
  // Leemos el tema del contexto global para saber qué texto mostrar en el botón.
  const { tema, alternarTema } = usePortfolio()

  return (
    <nav className="navbar">
      <div className="contenedor navbar__contenido">
        {/* Nombre del sitio: lleva siempre al inicio */}
        <Link to="/" className="navbar__marca">
          Portafolio
        </Link>

        <ul className="navbar__enlaces">
          {enlaces.map((enlace) => (
            <li key={enlace.ruta}>
              {/* NavLink agrega la clase "active" al enlace de la página actual.
                  "end" evita que "/" quede marcado en todas las rutas. */}
              <NavLink to={enlace.ruta} end>
                {enlace.texto}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* El botón muestra el tema al que se va a cambiar, no el actual */}
        <button type="button" className="navbar__tema" onClick={alternarTema}>
          {tema === 'claro' ? '🌙 Oscuro' : '☀️ Claro'}
        </button>
      </div>
    </nav>
  )
}
